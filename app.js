import express from "express";
import * as dotenv from "dotenv";
import { conexion } from "./src/Database/Database.js";

dotenv.config();

await conexion.authenticate();

const app = express();
app.listen(process.env.APP_PORT);
console.log(`Servidor express montado puerto ${process.env.APP_PORT}`);

