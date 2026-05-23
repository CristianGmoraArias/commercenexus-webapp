import Navbar from '../components/Navbar'

function Ventas() {
  return (
    <div>
      <Navbar />

      <div style={{ padding: '30px' }}>
        <h1>Historial de Ventas</h1>

        <table border='1' cellPadding='10'>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Laptop Gamer</td>
              <td>1</td>
              <td>$3500</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Ventas