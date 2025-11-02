import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    code: { type: String, unique: true, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    status: { type: Boolean, default: true },
    stock: { type: Number, default: 0, min: 0 },
    category: { type: String, trim: true },
    thumbnails: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true, // 🕒 agrega createdAt / updatedAt automáticamente
    versionKey: false, // 🔇 elimina el campo __v
  }
);

// 📦 Paginación profesional
productSchema.plugin(mongoosePaginate);

// 🧱 Exportación del modelo
export const ProductModel = mongoose.model("Product", productSchema);

