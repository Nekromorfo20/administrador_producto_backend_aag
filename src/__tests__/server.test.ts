import { connectDB } from "../server"
import db from '../config/db'

// Creando datos "Mock" para la base de datos
jest.mock('../config/db')

describe('connectDB', () => {
    it('Should handle database connection error', async () => {
        // Se genera una función spy sobre un error provocado al ejecutarse "authenticate"
        jest.spyOn(db, 'authenticate').mockRejectedValueOnce(new Error('Hubo un error al conectar a la BD'))
        // Se genera una función spy sobre la función 'log'
        const consoleSpy = jest.spyOn(console, 'log')

        await connectDB()

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('Hubo un error al conectar a la BD')
        )
    })
})