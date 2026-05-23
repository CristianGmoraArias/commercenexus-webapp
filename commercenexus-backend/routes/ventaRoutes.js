const express = require('express')

const {
  registrarVenta
} = require('../controllers/ventaController')

const router = express.Router()

router.post('/', registrarVenta)

module.exports = router