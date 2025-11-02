# 🧩 Proyecto Final Backend - CoderHouse

## 📌 Descripción
Aplicación **e-commerce** desarrollada con **Node.js, Express, Handlebars y MongoDB**, que permite gestionar productos, carritos y stock en tiempo real.  
Incluye persistencia con Mongoose, vistas dinámicas, y comunicación en vivo mediante Socket.io.

## 🚀 Tecnologías principales
- ⚙️ **Node.js + Express** → Servidor backend y ruteo API REST.
- 🧱 **MongoDB + Mongoose** → Persistencia de datos.
- 🧩 **Handlebars** → Motor de plantillas para vistas dinámicas.
- ⚡ **Socket.io** → Comunicación en tiempo real (alta/baja de productos).
- 🎨 **CSS + JS Vanilla** → Estilo y lógica del lado del cliente.

## 📂 Estructura del proyecto
```
src/
├── models/         # Modelos de Mongoose (Product, Cart)
├── routes/         # Rutas API y vistas (products, carts, views)
├── views/          # Plantillas Handlebars (home, realtime, cart)
├── public/         # Archivos estáticos (CSS, JS, imágenes)
└── app.js          # Configuración principal del servidor
```

## 🧠 Funcionalidades principales
✅ CRUD completo de productos con paginación, filtros y ordenamiento.  
✅ CRUD de carritos con manejo de stock automático.  
✅ Persistencia total con MongoDB (sin archivos locales).  
✅ Vistas dinámicas con Handlebars y navegación entre páginas.  
✅ Actualización **en tiempo real** mediante Socket.io.  
✅ Contador de carrito persistente entre vistas.  

## 🔗 Rutas principales (API REST)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Listar productos con paginación y filtros |
| POST | `/api/products` | Crear un nuevo producto |
| PUT | `/api/products/:pid` | Actualizar un producto existente |
| DELETE | `/api/products/:pid` | Eliminar un producto |
| GET | `/api/carts/:cid` | Obtener carrito con productos poblados |
| POST | `/api/carts/:cid/product/:pid` | Agregar producto al carrito |
| PUT | `/api/carts/:cid/products/:pid` | Actualizar cantidad de producto |
| DELETE | `/api/carts/:cid/products/:pid` | Eliminar producto del carrito |
| DELETE | `/api/carts/:cid` | Vaciar el carrito completo |

## ▶️ Cómo ejecutar el proyecto
1. Clonar el repositorio  
   ```bash
   git clone https://github.com/tuusuario/tu-repo.git
   cd tu-repo
   ```
2. Instalar dependencias  
   ```bash
   npm install
   ```
3. Crear archivo `.env` con las variables:  
   ```
   MONGO_URL=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/<db>
   PORT=8080
   ```
4. Iniciar el servidor  
   ```bash
   npm start
   ```
5. Acceder a:
   - 🏠 Catálogo: [http://localhost:8080/products](http://localhost:8080/products)
   - ⚡ Tiempo real: [http://localhost:8080/realtimeproducts](http://localhost:8080/realtimeproducts)
   - 🛒 Carrito: se genera automáticamente al agregar productos.

## ✨ Autor
**William Descarrega**  
_CoderHouse - Comisión 77545_

📧 [LinkedIn](https://www.linkedin.com/in/william-descarrega/)
