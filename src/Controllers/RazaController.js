import { Raza } from "../Models/Raza.js";


const getRaza = async (req, res) => {
    try {
        const {id} = req.params;
        const conDescripcion = req.body.decripcion;
        if(id){
            const razaPorId = conDescripcion == true ? await Raza.findByPk(id) : await Raza.findByPk(id, {
                attributes: ['id', 'nombre']
            });
            res.status(200).json(razaPorId);
        }else{
            const razas = conDescripcion == true ? await Raza.findAll() : await Raza.findAll({
                attributes: ['id', 'nombre']
            });
            res.status(200).json(razas);
        }
    }catch(error){
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {getRaza}