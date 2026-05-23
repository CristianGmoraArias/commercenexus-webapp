import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        gap: '20px',
        background: '#111827',
        padding: '15px'
      }}
    >
      <Link to='/' style={{ color: 'white' }}>Dashboard</Link>
      <Link to='/inventario' style={{ color: 'white' }}>Inventario</Link>
      <Link to='/ventas' style={{ color: 'white' }}>Ventas</Link>
      <Link to='/login' style={{ color: 'white' }}>Login</Link>
    </nav>
  )
}

export default Navbar