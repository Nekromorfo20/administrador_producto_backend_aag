import express from "express"
import router from "./router"
import colors from "colors"
import cors, { CorsOptions } from 'cors'
import morgan from 'morgan'
import swaggerUI from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from "./config/swagger"
import db from "./config/db"

// Conectar a base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
        // console.log(colors.blue("Conexión exitosa a la BD"))
    } catch (error) {
        console.log(colors.red.bold("Hubo un error al conectar a la BD"))
    }
}

connectDB()

// Instanciar de express
const server = express()

// Permitir conexiones
const corsOptions : CorsOptions = {
    origin: (origin, callback) => {
        if (origin ===  process.env.FRONTEND_URL) {
            callback(null, true)
        } else {
            callback(new Error('Error de cors'))
        }
    }
}
server.use(cors(corsOptions))

// Leer datos de formularios
server.use(express.json())

// Logging de peticiones HTTP
server.use(morgan('dev'))

server.use('/api/products', router)

// Docs
server.use('/docs',swaggerUI.serve, swaggerUI.setup(swaggerSpec, swaggerUiOptions))

export default server