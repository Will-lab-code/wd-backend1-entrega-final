# 🛠 Proyecto Backend: Gestión de Productos con Websockets

Este proyecto es parte del curso de **Backend en Coderhouse** y tiene como objetivo implementar un servidor Express con gestión de productos, vistas con Handlebars y actualización en tiempo real mediante **Socket.io**.

---

## 🚀 Funcionalidades principales

- API RESTful para CRUD de productos (`/api/products`)
- Websockets para actualización de productos en tiempo real
- Vistas renderizadas con Handlebars
- Estilo moderno y simple con HTML + CSS
- Separación en capas: rutas, managers, vistas
- Servidor Express modularizado

---

## 📁 Estructura del proyecto

```
📦 backend
├── public/                # Archivos estáticos (CSS, JS del cliente)
│   └── js/realtime.js
├── routes/                # Rutas de la API y vistas
│   ├── products.routes.js
│   ├── carts.routes.js
│   └── views.routes.js
├── managers/              # Lógica de negocio (ProductManager)
│   └── ProductManager.js
├── views/                 # Vistas Handlebars
│   ├── layouts/
│   │   └── main.handlebars
│   ├── home.handlebars
│   └── realtimeProducts.handlebars
├── data/                  # Almacenamiento de productos
│   └── products.json
├── app.js                 # Configuración principal del servidor
└── package.json
```

---

## 🌐 Rutas principales

### 🌍 Vistas

- `GET /home` → Lista de productos (vista HTML)
- `GET /realtimeproducts` → Vista en tiempo real

### 🔁 API REST (`/api/products`)

- `GET /` → Obtener todos los productos
- `GET /:pid` → Obtener producto por ID
- `POST /` → Crear nuevo producto (JSON)
- `PUT /:pid` → Actualizar producto existente
- `DELETE /:pid` → Eliminar producto por ID

### 🧠 WebSocket (Socket.io)
- Al agregar o eliminar productos desde `/realtimeproducts`, se actualiza en tiempo real la lista de productos gracias a **Socket.io**.

---

Autor: William Descarrega  
Curso: Coderhouse - Programación Backend