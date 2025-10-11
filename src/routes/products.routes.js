import express from 'express';
import ProductManager from '../managers/ProductManager.js';

const router = express.Router();
const productManager = new ProductManager('products.json');

// GET /api/products/
router.get('/', async (req, res) => {
  try {
    const products = await productManager.getAllProducts();
    res.json(products); // Devuelve JSON con todos los productos reales
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

export default router;