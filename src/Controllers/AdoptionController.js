import { Adopcion } from "../Models/Adopcion.js";
import { Mascota } from "../Models/Mascota.js";


const adoptarMascota = async (req, res) => {
    try {
        const {
            nomAdoptante,
            correoAdoptante,
            telAdoptante,
            TipoIdAdoptante,
            NumIdAdoptante,
            idMascota
        } = req.body;

        const existe = await Mascota.count({where :{id:idMascota}});
        if(existe < 0) res.status(200).json({errorMesagge: `No se encontro mascota con id ${idMascota}`});

        const adopcion = await Adopcion.create({
            id_mascota: idMascota,
            nomnombre_adoptante: nomAdoptante,
            tipo_documento_adoptante: TipoIdAdoptante,
            numero_documento_adoptante: NumIdAdoptante,
            telefono_adoptante: telAdoptante,
            correo_adoptante: correoAdoptante
        });
        
        res.status(200).json({mesagge: `${adopcion.id}`});
    } catch (error) {
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {adoptarMascota}