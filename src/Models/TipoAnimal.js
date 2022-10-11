import { DataTypes } from "sequelize";
import { conexion } from "../Database/Database.js";

const TipoAnimal = conexion.define('animal_type', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.TEXT
    }    
});

export {TipoAnimal}