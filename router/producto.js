const express = require("express");
const ProductoController = require("../controllers/producto");
const md_auth = require("../middlewares/authenticated");

const api = express.Router();

api.post("/producto", md_auth.asureAuth, ProductoController.createProducto);
api.get("/producto", md_auth.asureAuth, ProductoController.getProductos);

module.exports = api;