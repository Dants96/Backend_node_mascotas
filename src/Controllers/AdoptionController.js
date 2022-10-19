import { Adopcion } from "../Models/Adopcion.js";
import { Mascota } from "../Models/Mascota.js";


const adoptarMascota = async (req, res) => {
    try {
        console.log(req.body);
        const {
            nombre_adoptante:nomAdoptante,
            correo_adoptante:correoAdoptante,
            telefono_adoptante:telAdoptante,
            tipo_documento_adoptante:TipoIdAdoptante,
            numero_documento_adoptante:NumIdAdoptante,
            id_mascota:idMascota
        } = req.body;

        const mascota = await Mascota.findByPk(idMascota);
        if(!mascota) res.status(400).json({});

        const adopcion = await Adopcion.create({
            mascota_id: idMascota,
            nombre_adoptante: nomAdoptante,
            tipo_documento_adoptante: TipoIdAdoptante,
            numero_documento_adoptante: NumIdAdoptante,
            telefono_adoptante: telAdoptante,
            correo_adoptante: correoAdoptante
        });

        mascota.adopcion = true;
        mascota.save();
        res.status(200).json(adopcion);
    } catch (error) {
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {adoptarMascota}