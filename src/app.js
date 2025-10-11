import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { engine } from 'express-handlebars';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';

import productsRouter from './routes/products.routes.js';
import cartsRouter from './routes/carts.routes.js';
import viewsRouter from './routes/views.routes.js';
import ProductManager from './managers/ProductManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new SocketIO(httpServer); // 🚀 Socket.io activado

const productManager = new ProductManager('products.json');

// Motor de plantillas
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Archivos públicos
app.use(express.static(path.join(__dirname, 'public')));

// Middleware JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

// Websocket connection
io.on('connection', async (socket) => {
  console.log('🔌 Cliente conectado');

  // Enviar productos iniciales al conectar
  const products = await productManager.getAllProducts();
  socket.emit('update-products', products);

  // Agregar producto desde socket
  socket.on('add-product', async (data) => {
    await productManager.addProduct(data);
    const updated = await productManager.getAllProducts();
    io.emit('update-products', updated); // Broadcast a todos
  });

  // Eliminar producto desde socket
  socket.on('delete-product', async (id) => {
    await productManager.deleteProduct(id);
    const updated = await productManager.getAllProducts();
    io.emit('update-products', updated);
  });
});

// Iniciar servidor
const PORT = 8080;
httpServer.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
