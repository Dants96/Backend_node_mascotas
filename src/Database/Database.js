import { Sequelize } from "sequelize";
import * as dotenv from "dotenv";

dotenv.config();

const conexion = new Sequelize(process.env.DB_NAME,
    process.env.DB_DIALECT,
    process.env.DB_PASSWD, 
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
    }
);


export {conexion}



