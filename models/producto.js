const mongoose = require("mongoose");

const ProductoSchema = mongoose.Schema({
  codigo: { type: String, unique: true },
  nombre: String,
  descripcion: String,
  categoria: String,
  unidad_medida: String,
  stock_actual: Number,
  stock_minimo: Number,
  activo: { type: Boolean, default: true }
});

module.exports = mongoose.model("Producto", ProductoSchema);