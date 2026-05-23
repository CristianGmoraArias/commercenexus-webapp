const mongoose = require('mongoose')

const ventaSchema = new mongoose.Schema({
  producto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Producto'
  },
  cantidad: Number,
  total: Number,
  fecha: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('Venta', ventaSchema)