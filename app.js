import express from "express";
import * as dotenv from "dotenv";
import { conexion } from "./src/Database/Database.js";
import { TipoAnimal } from "./src/Models/TipoAnimal.js";
import { Raza } from "./src/Models/Raza.js";
import { Mascota } from "./src/Models/Mascota.js";
import { Adopcion } from "./src/Models/Adopcion.js";

dotenv.config();
const app = express();

conexion.authenticate({
        force: true
    })
    .then(() => {
        app.listen(process.env.APP_PORT);
        console.log(`Servidor express montado puerto ${process.env.APP_PORT}`);
    })
    .catch((err) => {
        console.log("No fue posible syncronizar base de datos   " + err)
    }
);




