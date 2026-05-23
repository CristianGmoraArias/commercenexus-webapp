function ProductCard({ producto, vender }) {
  return (
    <div
      style={{
        border: '1px solid gray',
        borderRadius: '10px',
        padding: '20px',
        width: '250px'
      }}
    >
      <h3>{producto.nombre}</h3>

      <p>Precio: ${producto.precio}</p>

      <p>Stock: {producto.stock}</p>

      <button onClick={() => vender(producto._id)}>
        Registrar Venta
      </button>
    </div>
  )
}

export default ProductCard