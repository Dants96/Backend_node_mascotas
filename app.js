import express from "express";
import bodyParser from "body-parser";
import * as dotenv from "dotenv";
import { conexion } from "./src/Database/Database.js";
import { routes } from "./src/Routes/Routes.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use(routes);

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




