import { DataTypes } from "sequelize";
import { conexion } from "../Database/Database.js";
import { Mascota } from "./Mascota.js";

const Adopcion = conexion.define('adoption', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_mascota: {
        type: DataTypes.INTEGER
    },
    nombre_adoptante: {
        type: DataTypes.STRING
    },
    tipo_documento_adoptante: {
        type: DataTypes.CHAR(3)                
    },
    fecha_nacimiento: {
        type: DataTypes.DATE
    },
    numero_documento_adoptante: {
        type: DataTypes.STRING
    },
    telefono_adoptante: {
        type: DataTypes.STRING
    },
    correo_adoptante:{
        type: DataTypes.STRING
    },
    fecha_adopcion: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
        
    },
   
});

Adopcion.hasOne(Mascota, {
    foreignKey: 'id',
    target_key: 'id_mascota'
});

export {Adopcion}