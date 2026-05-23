import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Inventario() {
  const [productos, setProductos] = useState([]);

  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    stock: "",
  });

  // Obtener productos
  const obtenerProductos = async () => {
    try {
      const response = await API.get("/productos");
      setProductos(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // Crear producto
  const crearProducto = async (e) => {
    e.preventDefault();

    try {
      await API.post("/productos", formulario);

      setFormulario({
        nombre: "",
        precio: "",
        stock: "",
      });

      obtenerProductos();
    } catch (error) {
      console.log(error);
    }
  };

  // Registrar venta
  const registrarVenta = async (id) => {
    try {
      await API.post("/ventas", {
        productoId: id,
        cantidad: 1,
      });

      obtenerProductos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Inventario</h1>

        {/* FORMULARIO */}

        <form onSubmit={crearProducto}>
          <input
            type="text"
            placeholder="Nombre"
            value={formulario.nombre}
            onChange={(e) =>
              setFormulario({
                ...formulario,
                nombre: e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="Precio"
            value={formulario.precio}
            onChange={(e) =>
              setFormulario({
                ...formulario,
                precio: e.target.value,
              })
            }
          />

          <br /><br />

          <input
            type="number"
            placeholder="Stock"
            value={formulario.stock}
            onChange={(e) =>
              setFormulario({
                ...formulario,
                stock: e.target.value,
              })
            }
          />

          <br /><br />

          <button type="submit">
            Crear Producto
          </button>
        </form>

        <hr />

        {/* PRODUCTOS */}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {productos.map((producto) => (
            <div
              key={producto._id}
              style={{
                border: "1px solid gray",
                padding: "20px",
                borderRadius: "10px",
                width: "250px",
              }}
            >
              <h3>{producto.nombre}</h3>

              <p>Precio: ${producto.precio}</p>

              <p>Stock: {producto.stock}</p>

              <button
                onClick={() =>
                  registrarVenta(producto._id)
                }
              >
                Registrar Venta
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventario;