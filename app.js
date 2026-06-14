const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { API_VERSION } = require("./constants");

const app = express();

//Import routings
const AuthRoutes = require("./router/auth");
const ProductoRoutes = require("./router/producto");
//Configure Body Parse
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

//Configure header HTTP - CORS
app.use(cors({
  origin: "http://localhost:3000"
}));

//Configure static folders
app.use(express.static("uploads"));

app.use(cors({
  origin: "http://localhost:3000"
}));

console.log("AuthRoutes:", AuthRoutes);
console.log("Tipo:", typeof AuthRoutes);

//Configure routings
app.use(`/api/${API_VERSION}`, AuthRoutes);
app.use(`/api/${API_VERSION}`, ProductoRoutes); // <-- ESTA ES LA ÚNICA LÍNEA QUE AGREGUÉ

module.exports = app;