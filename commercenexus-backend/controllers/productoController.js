const Producto = require("../models/Producto");

// Obtener productos
const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find();

    res.json(productos);
  } catch (error) {
    res.status(500).json(error);
  }
};

// Crear producto
const crearProducto = async (req, res) => {
  try {
    const producto = new Producto(req.body);

    await producto.save();

    res.json(producto);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  obtenerProductos,
  crearProducto,
};