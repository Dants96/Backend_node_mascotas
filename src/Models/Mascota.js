import { DataTypes } from "sequelize";
import { conexion } from "../Database/Database.js";
import { Raza } from "./Raza.js";

const Mascota = conexion.define('pet', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING
    },
    fecha_nacimiento: {
        type: DataTypes.DATEONLY
    },
    adoptado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    foto: {
        type: DataTypes.TEXT        
    }
},{
    underscored: true
});

Mascota.belongsTo(Raza, { as: 'raza'});

export {Mascota}