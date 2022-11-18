import { Router } from "express";
import { adoptarMascota } from "../Controllers/AdoptionController.js";
import { getMascotas, posMascotas, putMascota, delMascota } from "../Controllers/MascotaController.js";
import { getRaza } from "../Controllers/RazaController.js";
import { conexion } from "../Database/Database.js";

const routes = Router();

routes.get('/test', (req, res) => {
    let msg = "";
    msg = "Taller_unidad2_backEnd Corriendo correctamente!";
    conexion.authenticate({})
    .then(() => {
        msg += `    Servidor express montado puerto ${process.env.APP_PORT}`;
        res.send(msg);
    })
    .catch((err) => {
        msg = "     No fue posible syncronizar base de datos   " + err;
        res.send(msg);
    }
);

});

//Adopcion de mascota
routes.route("/Adopcion").post(adoptarMascota);
//Razas
routes.route("/Razas/:id?").get(getRaza);
//Mascotas
routes.route("/Mascotas/:id?")
    .get(getMascotas)
    .post(posMascotas)
    .put(putMascota)
    .delete(delMascota);


export {routes}