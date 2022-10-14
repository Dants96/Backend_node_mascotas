import { Mascota } from "../Models/Mascota.js";
import { Raza } from "../Models/Raza.js";

const getMascotas = async (req, res) => {
    try {
        const {id} = req.params;
        if(id){
            const mascotaPorId = await Mascota.findByPk(id);
            res.status(200).json(mascotaPorId);
        }else{
            const idTipoAnimal = req.body.id_tipo_animal;
            const mascotas = await !idTipoAnimal ? Mascota.findAll() : Mascota.findAll({
                include: [{
                        model: Raza,
                        required: true,
                        where: {id_tipo_animal: idTipoAnimal}
                }]
            });
            res.status(200).json(mascotas);
        }
    } catch (error) {
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {getMascotas}