import { Router } from "express";
import { ProductModel } from "../models/Product.model.js";
import { CartModel } from "../models/Cart.model.js";

const router = Router();

/**
 * 🏠 Vista principal: listado de productos con paginación y filtros
 */
router.get("/products", async (req, res) => {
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

    res.render("home", {
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `/products?page=${result.prevPage}&limit=${limit}`
        : null,
      nextLink: result.hasNextPage
        ? `/products?page=${result.nextPage}&limit=${limit}`
        : null,
    });
  } catch (error) {
    console.error("❌ Error al renderizar /products:", error);
    res.status(500).send("Error al cargar los productos");
  }
});

/**
 * 🛒 Vista de un carrito específico
 */
router.get("/carts/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await CartModel.findById(cid).populate("products.product").lean();

    if (!cart) return res.status(404).send("Carrito no encontrado");

    res.render("cart", { cart });
  } catch (error) {
    console.error("❌ Error al cargar carrito:", error);
    res.status(500).send("Error al cargar el carrito");
  }
});

/**
 * ⚡ Vista de productos en tiempo real (Socket.io)
 */
router.get("/realtimeproducts", async (req, res) => {
  try {
    const products = await ProductModel.find().lean();
    res.render("realTimeProducts", { products });
  } catch (error) {
    console.error("❌ Error al renderizar realtimeproducts:", error);
    res.status(500).send("Error al cargar los productos en tiempo real");
  }
});

/**
 * 🔀 Redirección raíz → /products
 */
router.get("/", (req, res) => res.redirect("/products"));

export default router;
