import { Router } from "express";
import { ProductModel } from "../models/Product.model.js";

const router = Router();

/**
 * GET /api/products
 * Lista productos con filtros, paginación y orden
 */
router.get("/", async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    let filter = {};
    if (query) {
      filter = {
        $or: [
          { category: { $regex: query, $options: "i" } },
          { title: { $regex: query, $options: "i" } },
        ],
      };
    }

    const options = {
      limit: parseInt(limit),
      page: parseInt(page),
      sort: sort ? { price: sort === "asc" ? 1 : -1 } : {},
      lean: true,
    };

    const result = await ProductModel.paginate(filter, options);

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `/api/products?page=${result.prevPage}&limit=${limit}`
        : null,
      nextLink: result.hasNextPage
        ? `/api/products?page=${result.nextPage}&limit=${limit}`
        : null,
    });
  } catch (error) {
    console.error("❌ Error al obtener productos:", error);
    res.status(500).json({ status: "error", message: "Error al obtener productos" });
  }
});

/**
 * POST /api/products
 * Crea un nuevo producto
 */
router.post("/", async (req, res) => {
  try {
    const { title, description, code, price, stock, category, thumbnails, status } = req.body;

    if (!title || !code || !price) {
      return res.status(400).json({
        status: "error",
        message: "Faltan campos obligatorios: title, code, price",
      });
    }

    const newProduct = await ProductModel.create({
      title,
      description,
      code,
      price,
      stock,
      category,
      thumbnails,
      status,
    });

    res.status(201).json({
      status: "success",
      message: "Producto creado correctamente",
      payload: newProduct,
    });
  } catch (error) {
    console.error("❌ Error al crear producto:", error);
    if (error.code === 11000) {
      res.status(400).json({
        status: "error",
        message: "El código del producto ya existe",
      });
    } else {
      res.status(500).json({
        status: "error",
        message: "Error interno al crear producto",
      });
    }
  }
});

/**
 * PUT /api/products/:pid
 * Actualiza un producto existente
 */
router.put("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const updateData = req.body;

    const updatedProduct = await ProductModel.findByIdAndUpdate(pid, updateData, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }

    res.json({
      status: "success",
      message: "Producto actualizado correctamente",
      payload: updatedProduct,
    });
  } catch (error) {
    console.error("❌ Error al actualizar producto:", error);
    res.status(500).json({
      status: "error",
      message: "Error al actualizar producto",
    });
  }
});

/**
 * DELETE /api/products/:pid
 * Elimina un producto por su ID
 */
router.delete("/:pid", async (req, res) => {
  try {
    const { pid } = req.params;

    const deletedProduct = await ProductModel.findByIdAndDelete(pid);

    if (!deletedProduct) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }

    res.json({
      status: "success",
      message: "Producto eliminado correctamente",
      payload: deletedProduct,
    });
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error);
    res.status(500).json({
      status: "error",
      message: "Error al eliminar producto",
    });
  }
});

export default router;

