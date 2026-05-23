require('dotenv').config()

const express = require('express')
const cors = require('cors')

const conectarDB = require('./config/db')

const productoRoutes = require('./routes/productoRoutes')
const ventaRoutes = require('./routes/ventaRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

conectarDB()

app.use(cors())
app.use(express.json())

app.use('/api/productos', productoRoutes)
app.use('/api/ventas', ventaRoutes)
app.use('/api/auth', authRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en puerto ${process.env.PORT}`)
})