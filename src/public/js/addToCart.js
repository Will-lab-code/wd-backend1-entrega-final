// 📦 Asegura que exista un carrito (lo crea si no existe)
async function ensureCart() {
  let cartId = localStorage.getItem("cartId");
  if (!cartId) {
    const res = await fetch("/api/carts", { method: "POST" });
    const data = await res.json();
    cartId = data.payload._id;
    localStorage.setItem("cartId", cartId);
    console.log("🛒 Nuevo carrito creado:", cartId);
  }
  return cartId;
}

// 📊 Obtiene la cantidad total de unidades en el carrito
async function getCartCount(cartId) {
  try {
    const res = await fetch(`/api/carts/${cartId}`);
    const data = await res.json();

    if (!data.payload?.products) return 0;

    // ✅ Suma las cantidades, aunque falte quantity
    return data.payload.products.reduce((acc, p) => acc + (p.quantity || 0), 0);
  } catch (err) {
    console.error("⚠️ Error al obtener carrito:", err);
    return 0;
  }
}

// 🧮 Actualiza el contador visual en el navbar
function updateCartCounterUI(count) {
  if (typeof window.updateCartCounter === "function") {
    window.updateCartCounter(count);
  } else {
    const counter = document.querySelector(".cart-counter");
    if (counter) counter.textContent = count;
  }
}

// 🧩 Actualiza visualmente el stock de un producto
function updateStockUI(button, newStock) {
  const stockElement = button.closest(".product-card")?.querySelector(".stock");
  if (stockElement) {
    stockElement.dataset.stock = newStock;
    stockElement.textContent = `Stock: ${newStock}`;
  }

  // Si se quedó sin stock, desactivar el botón
  if (newStock <= 0) {
    button.disabled = true;
    button.textContent = "Sin stock";
    button.style.backgroundColor = "#888";
  }
}

// 🛍 Maneja los clics en "Agregar al carrito"
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const productId = btn.dataset.id;
    const cartId = await ensureCart();

    // Leer el stock actual desde el DOM
    const stockElement = btn.closest(".product-card")?.querySelector(".stock");
    const currentStock = stockElement ? parseInt(stockElement.dataset.stock) : 0;

    if (currentStock <= 0) {
      animateButton(btn, "⚠️ Sin stock", "#e74c3c");
      return;
    }

    try {
      const res = await fetch(`/api/carts/${cartId}/product/${productId}`, {
        method: "POST",
      });
      const data = await res.json();

      if (res.ok) {
        animateButton(btn, "✅ Agregado", "#27ae60");

        // Actualizar contador global
        const count = await getCartCount(cartId);
        updateCartCounterUI(count);

        // Actualizar stock en pantalla
        updateStockUI(btn, currentStock - 1);
      } else {
        animateButton(btn, "⚠️ " + (data.message || "Error"), "#e74c3c");
      }
    } catch (err) {
      console.error("❌ Error al agregar producto:", err);
      animateButton(btn, "⚠️ Error", "#e74c3c");
    }
  });
});

/**
 * 🎨 Animación del botón al agregar producto
 */
function animateButton(button, text, color) {
  const originalText = "🛒 Agregar al carrito";
  const originalColor = "#3498db";

  button.textContent = text;
  button.style.backgroundColor = color;
  button.style.transition = "all 0.3s ease";
  button.style.transform = "scale(1.05)";
  setTimeout(() => (button.style.transform = "scale(1)"), 150);

  // Volver al estado original después de 1.5 segundos (solo si hay stock)
  setTimeout(() => {
    const stock = button.closest(".product-card")?.querySelector(".stock");
    if (!stock || parseInt(stock.dataset.stock) > 0) {
      button.textContent = originalText;
      button.style.backgroundColor = originalColor;
    }
  }, 1500);
}

// 🔁 Restaurar contador al recargar la página
window.addEventListener("DOMContentLoaded", async () => {
  const cartId = localStorage.getItem("cartId");
  if (cartId) {
    const count = await getCartCount(cartId);
    updateCartCounterUI(count);
  }
});
