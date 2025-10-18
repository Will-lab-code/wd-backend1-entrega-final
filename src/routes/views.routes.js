import { Router } from 'express'
import ProductManager from '../managers/ProductManager.js'

const router = Router()
const pm = new ProductManager('products.json')

// Ruta /home → HTTP normal
router.get('/home', async (req, res) => {
  const products = await pm.getAllProducts()
  res.render('home', { products })
})

router.get('/realtimeproducts', async (req, res) => {
  const products = await pm.getAllProducts()
  res.render('realTimeProducts', { products })
})

router.get('/', (req, res) => {
  res.redirect('/home');
});

export default router
