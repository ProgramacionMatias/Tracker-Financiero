import { Sequelize } from "sequelize-typescript";
import dotenv from 'dotenv'
dotenv.config()

export const db = new Sequelize(process.env.DATABASE_URL, {
    models: [__dirname + '/../models/**/*'], //donde buscar los modelos que se usaran para interactuar con la base de datos

    dialectOptions: {
        ssl: {
            require: false
        }
    }
})