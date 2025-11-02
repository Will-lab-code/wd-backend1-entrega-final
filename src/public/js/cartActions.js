// 📌 Obtiene el ID del carrito desde la URL
const pathParts = window.location.pathname.split("/");
const cartId = pathParts[pathParts.length - 1];

// 🔁 Actualiza el contador del carrito del navbar
async function updateNavbarCounter() {
  try {
    const res = await fetch(`/api/carts/${cartId}`);
    const data = await res.json();
    const count = data.payload?.products?.length || 0;

    if (typeof window.updateCartCounter === "function") {
      window.updateCartCounter(count);
    }
  } catch (err) {
    console.error("⚠️ Error al actualizar contador del navbar:", err);
  }
}

// 🗑 Eliminar producto individual
document.querySelectorAll(".remove-item").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const productId = btn.dataset.id;

    if (!confirm("¿Eliminar este producto del carrito?")) return;

    try {
      const res = await fetch(`/api/carts/${cartId}/products/${productId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        btn.parentElement.remove();
        await updateNavbarCounter();
        console.log(`🗑 Producto ${productId} eliminado del carrito`);
      } else {
        alert("Error al eliminar el producto.");
      }
    } catch (err) {
      console.error("❌ Error al eliminar producto:", err);
    }
  });
});

// 🧹 Vaciar carrito completo
document.getElementById("clearCart")?.addEventListener("click", async () => {
  if (!confirm("¿Seguro que querés vaciar el carrito completo?")) return;

  try {
    const res = await fetch(`/api/carts/${cartId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      document.getElementById("cartList").innerHTML = "";
      await updateNavbarCounter();
      alert("🧹 Carrito vaciado con éxito");
    } else {
      alert("Error al vaciar el carrito.");
    }
  } catch (err) {
    console.error("❌ Error al vaciar carrito:", err);
  }
});

// 🔄 Al cargar la página, sincronizar el contador con la BD
updateNavbarCounter();
