import Navbar from '../components/Navbar'

function Dashboard() {
  return (
    <div>
      <Navbar />

      <div style={{ padding: '30px' }}>
        <h1>CommerceNexus Dashboard</h1>

        <div style={{ display: 'flex', gap: '20px' }}>
          <div>
            <h3>Ventas del Día</h3>
            <p>$4.500</p>
          </div>

          <div>
            <h3>Productos</h3>
            <p>25</p>
          </div>

          <div>
            <h3>Clientes</h3>
            <p>18</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard