const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
  const { correo, password } = req.body

  const usuario = await Usuario.findOne({ correo })

  if (!usuario) {
    return res.status(404).json({
      mensaje: 'Usuario no encontrado'
    })
  }

  const passwordCorrecta = await bcrypt.compare(
    password,
    usuario.password
  )

  if (!passwordCorrecta) {
    return res.status(400).json({
      mensaje: 'Contraseña incorrecta'
    })
  }

  const token = jwt.sign(
    { id: usuario._id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )

  res.json({ token })
}

module.exports = {
  login
}