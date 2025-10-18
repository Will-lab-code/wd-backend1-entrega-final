import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js';

export default function createProductsRouter(io) {
  const router = Router();
  const pm = new ProductManager('products.json');

  // 🟢 GET /api/products → Obtener todos los productos
  router.get('/', async (req, res) => {
    try {
      const products = await pm.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los productos' });
    }
  });

  // 🟢 GET /api/products/:pid → Obtener producto por ID
  router.get('/:pid', async (req, res) => {
    try {
      const product = await pm.getProductById(req.params.pid);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener el producto' });
    }
  });

  // 🟡 POST /api/products → Agregar un producto
  router.post('/', async (req, res) => {
    try {
      const newProduct = await pm.addProduct(req.body);
      const updatedProducts = await pm.getAllProducts();

      // 🔁 Emitir actualización en tiempo real
      io.emit('update-products', updatedProducts);

      res.status(201).json(newProduct);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // 🟠 PUT /api/products/:pid → Actualizar producto existente
  router.put('/:pid', async (req, res) => {
    try {
      const updated = await pm.updateProduct(req.params.pid, req.body);
      if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });

      // 🔁 Emitir actualización en tiempo real
      const updatedProducts = await pm.getAllProducts();
      io.emit('update-products', updatedProducts);

      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // 🔴 DELETE /api/products/:pid → Eliminar producto
  router.delete('/:pid', async (req, res) => {
    try {
      const success = await pm.deleteProduct(req.params.pid);
      if (!success) return res.status(404).json({ error: 'Producto no encontrado' });

      // 🔁 Emitir actualización en tiempo real
      const updatedProducts = await pm.getAllProducts();
      io.emit('update-products', updatedProducts);

      res.json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar el producto' });
    }
  });

  return router;
}