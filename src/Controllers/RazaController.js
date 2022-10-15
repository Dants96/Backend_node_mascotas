import { Raza } from "../Models/Raza.js";
import { TipoAnimal } from "../Models/TipoAnimal.js";


const getRaza = async (req, res) => {
    try {
        const {id} = req.params;
        const conDescripcion = req.body.decripcion;
        if(id){
            const razaPorId = conDescripcion == true ? await Raza.findByPk(id) : await Raza.findByPk(id);
            res.status(200).json(razaPorId);
        }else{
            const razas = conDescripcion == true ? 
            await Raza.findAll({
                attributes: ['id', 'nombre', "descripcion"],
                include: [{
                    model: TipoAnimal,
                    as: "tipo_animal",
                    required: true,
                    attributes: ["id", "nombre"]
                }]
            }) : 
            await Raza.findAll({
                attributes: ['id', 'nombre'],
                include: [{
                    model: TipoAnimal,
                    as: "tipo_animal",
                    required: true,
                    attributes: ["id", "nombre"]
                }]
            });
            res.status(200).json(razas);
        }
    }catch(error){
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {getRaza}