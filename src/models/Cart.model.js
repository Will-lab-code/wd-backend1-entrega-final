import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product", // 🔗 Referencia directa al modelo de productos
          required: true,
        },
        quantity: { type: Number, default: 1, min: 1 },
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// 🧱 Exportación del modelo
export const CartModel = mongoose.model("Cart", cartSchema);
