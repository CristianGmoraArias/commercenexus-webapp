const Venta = require("../models/Venta");
const Producto = require("../models/Producto");

// Registrar venta
const registrarVenta = async (req, res) => {
  try {
    const { productoId, cantidad } = req.body;

    const producto = await Producto.findById(productoId);

    if (!producto) {
      return res.status(404).json({
        mensaje: "Producto no encontrado",
      });
    }

    if (producto.stock < cantidad) {
      return res.status(400).json({
        mensaje: "Stock insuficiente",
      });
    }

    producto.stock -= cantidad;

    await producto.save();

    const venta = new Venta({
      producto: producto._id,
      cantidad,
      total: producto.precio * cantidad,
    });

    await venta.save();

    res.json({
      mensaje: "Venta registrada",
      venta,
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  registrarVenta,
};