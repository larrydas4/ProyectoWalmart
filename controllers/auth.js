const bcrypt = require("bcryptjs");
const User = require("../models/user");
const jwt = require("../utils/jwt");// <-- Importamos nuestra utilidad de tokens

// 1. FUNCIÓN DE REGISTRO (Actualizada para Walmart)
async function register(req, res) {
  const { firstname, lastname, email, password, role } = req.body;

  if (!email) return res.status(400).send({ msg: "El email es obligatorio" });
  if (!password) return res.status(400).send({ msg: "La contraseña es obligatoria" });

  const salt = bcrypt.genSaltSync(10);
  const hashPassword = bcrypt.hashSync(password, salt);

  const user = new User({
    firstname,
    lastname,
    email: email.toLowerCase(),
    role: role || "almacenero", // Rol por defecto de Walmart
    active: true, // Lo dejamos en true para poder hacer login directamente
    password: hashPassword,
  });

  try {
    const userStorage = await user.save();
    res.status(200).send(userStorage);
  } catch (error) {
    console.error("=== ERROR REAL DE MONGOOSE ===", error);
    res.status(400).send({ 
      msg: "Error al crear el usuario", 
      detalle: error.message 
    });
  }
}

// 2. FUNCIÓN DE LOGIN (Nueva, para generar el Token JWT)
async function login(req, res) {
  const { email, password } = req.body;

  if (!email) return res.status(400).send({ msg: "El email es obligatorio" });
  if (!password) return res.status(400).send({ msg: "La contraseña es obligatoria" });

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).send({ msg: "El usuario no existe" });
    }

    // Verificamos la contraseña
    const check = await bcrypt.compare(password, user.password);

    if (!check) {
      return res.status(400).send({ msg: "Contraseña incorrecta" });
    }

    if (!user.active) {
      return res.status(401).send({ msg: "Usuario inactivo" });
    }

    // Si todo es correcto, devolvemos el token
    res.status(200).send({
      access: jwt.createAccessToken(user)
    });

  } catch (error) {
    res.status(500).send({ msg: "Error del servidor", detalle: error.message });
  }
}

// 3. EXPORTAMOS AMBAS FUNCIONES
module.exports = {
  register,
  login 
};