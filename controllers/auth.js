const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

async function register(req, res) {
  const { firstname, lastname, email, password } = req.body;

  if (!email) return res.status(400).send({ msg: "El email es obligatorio" });
  if (!password) return res.status(400).send({ msg: "La contraseña es obligatoria" });

  const salt = bcrypt.genSaltSync(10);
  const hashPassword = bcrypt.hashSync(password, salt);

  const user = new User({
    firstname,
    lastname,
    email: email.toLowerCase(),
    role: "user",
    active: false,
    password: hashPassword,
  });

  // 2. Guardamos el usuario usando await y capturamos el error real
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

module.exports = {
  register
};