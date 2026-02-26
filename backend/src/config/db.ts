import { Sequelize } from "sequelize-typescript";
import dotenv from 'dotenv'

dotenv.config()

export const db = new Sequelize(process.env.DATABASE_URL!, {
    models: [__dirname + '/../models/**/*'], // Cargando modelos dinámicamente según lo solicitado
    dialectOptions: {
        ssl: {
            require: false
        }
    }
})