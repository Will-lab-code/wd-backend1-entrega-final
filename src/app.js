import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { engine } from 'express-handlebars';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';

import productsRouter from './routes/products.routes.js';
import cartsRouter from './routes/carts.routes.js';
import viewsRouter from './routes/views.routes.js';
import { ProductModel } from "./models/Product.model.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new SocketIO(httpServer); // ✅ inicialización correcta

// 🧱 Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// ⚙️ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// 🔗 Conexión a MongoDB Atlas
mongoose.connect("mongodb+srv://wadescarrega_db_user:m%3APcs54fAgLTjQK@cluster0.akqqihk.mongodb.net/?appName=Cluster0")
  .then(() => console.log("✅ Conectado a la BD de Mongo Atlas"))
  .catch((error) => console.error("❌ Error de conexión:", error));

const db = mongoose.connection;
db.on('error', (err) => console.error('❌ Error en la conexión con MongoDB:', err));
db.once('open', () => console.log('🔗 Conexión a MongoDB establecida correctamente'));

// 🚦 Rutas API y vistas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

// 💬 WebSockets (manejo de productos en tiempo real)
io.on("connection", async (socket) => {
  console.log("🟢 Nuevo cliente conectado");

  // Enviar lista inicial
  const products = await ProductModel.find().lean();
  socket.emit("update-products", products);

  // 📩 Agregar producto
  socket.on("add-product", async (data) => {
    try {
      await ProductModel.create(data);
      const updated = await ProductModel.find().lean();
      io.emit("update-products", updated);
    } catch (error) {
      console.error("❌ Error al agregar producto:", error);
    }
  });

  // 🗑 Eliminar producto
  socket.on("delete-product", async (id) => {
    try {
      await ProductModel.findByIdAndDelete(id);
      const updated = await ProductModel.find().lean();
      io.emit("update-products", updated);
    } catch (error) {
      console.error("❌ Error al eliminar producto:", error);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 Cliente desconectado");
  });
});

// 🚀 Servidor HTTP
const PORT = 8080;
httpServer.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});

