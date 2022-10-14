import { Raza } from "../Models/Raza.js";


const getRaza = async (req, res) => {
    try {
        const {id} = req.params;
        if(id){
            const razaPorId = await Raza.findByPk(id);
            res.status(200).json(razaPorId);
        }else{
            const razas = await Raza.findAll();
            res.status(200).json(razas);
        }
    }catch(error){
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


export {getRaza}