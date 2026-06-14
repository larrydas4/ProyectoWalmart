const express = require("express");
const AuthController = require("../controllers/auth");

const api = express.Router();

// Aquí están nuestras dos rutas:
api.post("/auth/register", AuthController.register);
api.post("/auth/login", AuthController.login); // <-- ESTA ES LA LÍNEA CLAVE

module.exports = api;