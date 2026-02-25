import express from 'express'
import colors from 'colors'
import morgan from 'morgan'
import cors from 'cors'
import { db } from './config/db'
import productRoutes from './routes/product'


async function connectDB() {
    try {
        await db.authenticate()
        db.sync() // cuando definamos el modelo este metodo sync nos crea las tablas y las columnas en la base de datos en automatico
        console.log(colors.blue.bold('Conexion exitosa a la DB'))
    } catch (error) {
        console.log(error)
    }
}
connectDB()

// Creamos una instancia de express
const app = express()

// Habilitar CORS
app.use(cors())
// Morgan para tener el login a nuestra restAPI
app.use(morgan('dev'))
// Express. json para poder leer los formularios
app.use(express.json())

// Rutas
app.use('/api/products', productRoutes)

export default app