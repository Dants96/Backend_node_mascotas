import { Router } from "express";
import { adoptarMascota } from "../Controllers/AdoptionController.js";
import { getRaza } from "../Controllers/RazaController.js";

const routes = Router();

routes.get('/aa/:idA?', (req, res) => {
    const {idA} = req.params;
    console.log(req.params);
    console.log(idA);
    if(idA){
        res.send("test funcional router validado el slash " + idA);
    }else{
        res.send("En teoria no se ingreso ningun slash id");
    }
});

//Adopcion de mascota
routes.route("/Adopcion").post(adoptarMascota);
//Razas
routes.route("/Razas/:id?").get(getRaza);
//Mascotas
routes.route("Mascotas/")


export {routes}