const express = require('express')

const {
  obtenerProductos,
  crearProducto
} = require('../controllers/productoController')

const router = express.Router()

router.get('/', obtenerProductos)
router.post('/', crearProducto)

module.exports = router