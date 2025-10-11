const socket = io();

// 📥 Cuando recibo productos desde el servidor
socket.on('update-products', (products) => {
  const list = document.getElementById('productList');
  list.innerHTML = ''; // Limpiar

  products.forEach((p) => {
    const item = document.createElement('li');
    item.innerHTML = `
      <strong>${p.title}</strong> – $${p.price}
      <button onclick="deleteProduct(${p.id})">🗑 Eliminar</button>
    `;
    list.appendChild(item);
  });
});

// 📨 Enviar nuevo producto
document.getElementById('productForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const form = e.target;
  const product = {
    title: form.title.value,
    description: form.description.value,
    code: form.code.value,
    price: parseFloat(form.price.value),
    status: true,
    stock: parseInt(form.stock.value),
    category: form.category.value,
    thumbnails: form.thumbnails.value ? form.thumbnails.value.split(',') : []
  };

  socket.emit('add-product', product);
  form.reset();
});

// ❌ Eliminar producto
function deleteProduct(id) {
  socket.emit('delete-product', id);
}
