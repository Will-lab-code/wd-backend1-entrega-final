import { Router } from "express";
import { CartModel } from "../models/Cart.model.js";
import { ProductModel } from "../models/Product.model.js";

const router = Router();

/**
 * POST /api/carts
 * Crea un carrito vacío
 */
router.post("/", async (req, res) => {
  try {
    const newCart = await CartModel.create({ products: [] });
    res.status(201).json({
      status: "success",
      message: "🛒 Carrito creado correctamente",
      payload: newCart,
    });
  } catch (error) {
    console.error("❌ Error al crear carrito:", error);
    res.status(500).json({
      status: "error",
      message: "Error al crear carrito",
    });
  }
});

/**
 * POST /api/carts/:cid/product/:pid
 * Agrega un producto al carrito y actualiza el stock
 */
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    // 🔍 Buscar producto
    const product = await ProductModel.findById(pid);
    if (!product)
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });

    // 🚫 Sin stock
    if (product.stock <= 0)
      return res.status(400).json({ status: "error", message: "Sin stock disponible" });

    // 🛒 Buscar carrito (o crearlo si no existe)
    let cart = await CartModel.findById(cid);
    if (!cart) {
      console.warn("⚠️ Carrito no encontrado, se creará uno nuevo automáticamente");
      cart = await CartModel.create({ products: [] });
    }

    // 📦 Buscar producto dentro del carrito
    const existingProduct = cart.products.find(p => p.product.toString() === pid);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    // 🔄 Reducir stock del producto
    product.stock -= 1;

    await Promise.all([cart.save(), product.save()]);

    // ✅ Poblamos antes de devolverlo, así quantity se ve correctamente
    const updatedCart = await CartModel.findById(cart._id).populate("products.product");

    res.json({
      status: "success",
      message: "✅ Producto agregado al carrito y stock actualizado",
      payload: updatedCart,
    });
  } catch (error) {
    console.error("❌ Error al agregar producto al carrito:", error);
    res.status(500).json({
      status: "error",
      message: "Error al agregar producto al carrito",
    });
  }
});

/**
 * GET /api/carts/:cid
 * Obtiene el carrito con los productos poblados
 */
router.get("/:cid", async (req, res) => {
  try {
    const cart = await CartModel.findById(req.params.cid).populate("products.product");
    if (!cart)
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    res.json({ status: "success", payload: cart });
  } catch (error) {
    console.error("❌ Error al obtener carrito:", error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener el carrito",
    });
  }
});

/**
 * PUT /api/carts/:cid/products/:pid
 * Actualiza cantidad de producto (incrementa o disminuye)
 */
router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await CartModel.findById(cid);
    if (!cart)
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    const item = cart.products.find(p => p.product.toString() === pid);
    if (!item)
      return res.status(404).json({ status: "error", message: "Producto no encontrado en el carrito" });

    // 🔄 Obtener producto
    const product = await ProductModel.findById(pid);
    if (!product)
      return res.status(404).json({ status: "error", message: "Producto no encontrado en BD" });

    // Si la nueva cantidad es menor → restaurar stock
    if (quantity < item.quantity) {
      const diff = item.quantity - quantity;
      product.stock += diff;
    }

    // Si la nueva cantidad es mayor → verificar stock disponible
    if (quantity > item.quantity) {
      const diff = quantity - item.quantity;
      if (product.stock < diff)
        return res.status(400).json({ status: "error", message: "No hay stock suficiente" });
      product.stock -= diff;
    }

    item.quantity = quantity;

    await Promise.all([cart.save(), product.save()]);

    res.json({
      status: "success",
      message: "🔄 Cantidad actualizada correctamente y stock ajustado",
      payload: cart,
    });
  } catch (error) {
    console.error("❌ Error al actualizar cantidad:", error);
    res.status(500).json({
      status: "error",
      message: "Error al actualizar cantidad",
    });
  }
});

/**
 * DELETE /api/carts/:cid/products/:pid
 * Elimina producto y restaura su stock
 */
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await CartModel.findById(cid);
    if (!cart)
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    const item = cart.products.find(p => p.product.toString() === pid);

    // 🔁 Restaurar stock si existía en el carrito
    if (item) {
      const product = await ProductModel.findById(pid);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    cart.products = cart.products.filter(p => p.product.toString() !== pid);
    await cart.save();

    res.json({
      status: "success",
      message: "🗑 Producto eliminado y stock restaurado",
      payload: cart,
    });
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error);
    res.status(500).json({
      status: "error",
      message: "Error al eliminar producto",
    });
  }
});

/**
 * DELETE /api/carts/:cid
 * Vacía carrito y restaura stock de todos los productos
 */
router.delete("/:cid", async (req, res) => {
  try {
    const cart = await CartModel.findById(req.params.cid).populate("products.product");
    if (!cart)
      return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    // 🔁 Restaurar stock de todos los productos
    for (const item of cart.products) {
      const product = await ProductModel.findById(item.product._id);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    cart.products = [];
    await cart.save();

    res.json({
      status: "success",
      message: "🧹 Carrito vaciado y stock restaurado",
      payload: cart,
    });
  } catch (error) {
    console.error("❌ Error al vaciar carrito:", error);
    res.status(500).json({
      status: "error",
      message: "Error al vaciar carrito",
    });
  }
});

export default router;
