import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { engine } from 'express-handlebars';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';

import createProductsRouter from './routes/products.routes.js';
import cartsRouter from './routes/carts.routes.js';
import viewsRouter from './routes/views.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new SocketIO(httpServer); // ✅ Socket.io activado

// 🛠 Motor de plantillas
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// 📂 Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// 📦 Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🚀 Rutas
app.use('/api/products', createProductsRouter(io)); // 🔁 Le pasamos io
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

// 🚀 Servidor
const PORT = 8080;
httpServer.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});