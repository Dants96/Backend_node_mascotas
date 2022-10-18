import { Op } from "sequelize";
import { Mascota } from "../Models/Mascota.js";
import { Raza } from "../Models/Raza.js";

const getMascotas = async (req, res) => {
    try {
        const {id} = req.params;
        if(id){
            const mascotaPorId = await Mascota.findByPk(id, {include: [{
                model: Raza,
                as: 'raza',
                required: true               
            }]});
            res.status(200).json(mascotaPorId);
        }else{
            const idTipoAnimal = req.body.id_tipo_animal;
            const estadoAdopcion = req.body.estado_adopcion || false;
            const mascotas = !idTipoAnimal ? 
                await Mascota.findAll({
                    attributes: {exclude: ['razaId']},           
                    include: [{
                        model: Raza,
                        as: 'raza',
                        required: true,                       
                        attributes: ["id", "nombre"]
                    }],
                    where: {
                        adoptado: estadoAdopcion
                }}) :
                await Mascota.findAll({    
                    attributes: {exclude: ['razaId']},           
                    include: [{
                        model: Raza,
                        as: 'raza',
                        required: true,
                        where: {
                            tipo_animal_id: idTipoAnimal
                        },
                        attributes: ["id", "nombre"]
                    }],
                    where: {
                        adoptado: estadoAdopcion
                    }
                });
                
            res.status(200).json(mascotas);
        }
    } catch (error) {
        res.status(400).json({ errorMesagge: `${error}`});
    }
}

const posMascotas = async (req, res) => {
    try {
        console.log(req.body)
        const {nombre:nombreMascota, id_raza:idRaza, fecha_nacimiento:fechaNacimiento, foto:fotoMascota} = req.body;
        console.log(nombreMascota, idRaza, fechaNacimiento);
        const razaMascota = await Raza.findByPk(idRaza, {attributes: ["id", "nombre"]});
        if(!razaMascota) res.estatus(400).json({});
        
        let newMascota = await Mascota.create({
            nombre: nombreMascota,
            fecha_nacimiento: fechaNacimiento,
            razaId : idRaza,
            foto: fotoMascota
        });

        newMascota = newMascota.toJSON();
        newMascota.raza = razaMascota.toJSON();

        res.status(200).json(newMascota);        

    } catch (error) {
        res.status(400).json({ errorMesagge: `${error}`});
    }
}


const putMascota = async (req, res) => {
    try {
        const {id:idMasota} = req.params;
        const {nombre:nombreMascota, id_raza:idRaza, fecha_nacimiento:fechaNacimiento} = req.body;

        const currMascota = await Mascota.findByPk(idMasota);
        if(!currMascota) res.status(404).json({});

        currMascota.nombre = nombreMascota;
        currMascota.id_raza = idRaza;
        currMascota.fecha_nacimiento = fechaNacimiento;

        await currMascota.save();

        res.status(200).json(currMascota);

    } catch (error) {
        
    }
}


const delMascota = async (req, res) => {
    try {
        const {id:idMascota} = res.params;
        const currMascota = await Mascota.findByPk(idMascota);
        if(!currMascota) res.status(404).json({});

        await Mascota.destroy({where: {id: idMascota}});
        res.status(200).json({body:{id:idMascota}});


    } catch (error) {
        
    }
}


export {getMascotas, posMascotas, putMascota, delMascota}