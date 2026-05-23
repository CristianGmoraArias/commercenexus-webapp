import { useState } from 'react'
import API from '../services/api'

function Login() {
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')

  const iniciarSesion = async () => {
    try {
      const response = await API.post('/auth/login', {
        correo,
        password
      })

      localStorage.setItem('token', response.data.token)

      alert('Login exitoso')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={{ padding: '50px' }}>
      <h1>Login</h1>

      <input
        type='email'
        placeholder='Correo'
        onChange={(e) => setCorreo(e.target.value)}
      />

      <br /><br />

      <input
        type='password'
        placeholder='Contraseña'
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={iniciarSesion}>
        Ingresar
      </button>
    </div>
  )
}

export default Login