const Producto = require("../models/producto");

async function createProducto(req, res) {
  const producto = new Producto(req.body);
  try {
    const productoStored = await producto.save();
    res.status(201).send(productoStored);
  } catch (error) {
    res.status(400).send({ msg: "Error al crear el producto", detalle: error.message });
  }
}

async function getProductos(req, res) {
  try {
    const productos = await Producto.find();
    res.status(200).send(productos);
  } catch (error) {
    res.status(400).send({ msg: "Error al obtener productos", detalle: error.message });
  }
}

module.exports = { createProducto, getProductos };