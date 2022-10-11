import { DataTypes } from "sequelize";
import { conexion } from "../Database/Database.js";
import { TipoAnimal } from "./TipoAnimal.js";

const Raza = conexion.define('raza', {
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
    },
    id_tipo_animal: {
        type: DataTypes.INTEGER
    }    
});

Raza.belongsTo(TipoAnimal, {
    foreignKey: 'id',
    target_key: 'id_tipo_animal'
});

export {Raza}