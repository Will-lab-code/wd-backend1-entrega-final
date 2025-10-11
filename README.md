# Entrega N°2 - Backend con Websockets y Handlebars

## 📌 Descripción

Este proyecto consiste en un servidor backend desarrollado con **Node.js**, utilizando **Express**, **Handlebars** como motor de plantillas y **Socket.io** para la comunicación en tiempo real.

Forma parte del curso de **Programación Backend - Coderhouse**, y corresponde a la **Entrega N°2**, que extiende la entrega anterior sumando vistas y comunicación en tiempo real.

---

## 🚀 Funcionalidades principales

### 🏠 Vista `/home`
- Muestra todos los productos disponibles.
- Renderiza los datos utilizando Handlebars.

### 🔁 Vista `/realtimeproducts`
- Muestra la misma lista de productos que `/home`, pero se actualiza automáticamente en tiempo real.
- Permite agregar y eliminar productos mediante Websockets.
- La lista se actualiza dinámicamente sin necesidad de recargar la página.

---

## ⚙️ Tecnologías utilizadas

- Node.js
- Express.js
- Handlebars
- Socket.io
- JavaScript (ES Modules)
- Bootstrap (para estilos básicos)

---

## 📁 Estructura de carpetas

```
src/
├── app.js
├── managers/
│   ├── ProductManager.js
│   └── CartManager.js
├── routes/
│   ├── products.routes.js
│   ├── carts.routes.js
│   └── views.routes.js
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   ├── home.handlebars
│   └── realTimeProducts.handlebars
├── public/
│   └── js/
│       └── realtime.js
├── data/
│   ├── products.json
│   └── carts.json
```

---

## 📝 Notas

- Para ejecutar el proyecto:
  ```bash
  node src/app.js
  ```
- Asegurate de tener `"type": "module"` en tu `package.json` para usar `import` / `export`.

- El archivo `.gitignore` incluye:
  ```
  node_modules
  ```

---

## ✅ Estado de entrega

✔️ Estructura de carpetas correcta  
✔️ Productos renderizados con Handlebars  
✔️ Websockets funcionando  
✔️ Actualización en tiempo real  
✔️ README incluido  

---

Autor: William Descarrega  
Curso: Coderhouse - Programación Backend