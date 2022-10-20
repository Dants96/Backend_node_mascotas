import { Router } from "express";
import { adoptarMascota } from "../Controllers/AdoptionController.js";
import { getMascotas, posMascotas, putMascota, delMascota } from "../Controllers/MascotaController.js";
import { getRaza } from "../Controllers/RazaController.js";

const routes = Router();

routes.get('/aaa/:idA?', (req, res) => {
    res.send("Taller_unidad2_backEnd");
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