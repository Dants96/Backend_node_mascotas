import { DataTypes } from "sequelize";
import { conexion } from "../Database/Database.js";
import { Mascota } from "./Mascota.js";

const Adopcion = conexion.define('adoption', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre_adoptante: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tipo_documento_adoptante: {
        type: DataTypes.CHAR(3),
        allowNull: false                
    },
    numero_documento_adoptante: {
        type: DataTypes.STRING,
        allowNull: false
    },
    telefono_adoptante: {
        type: DataTypes.STRING,
        allowNull: false
    },
    correo_adoptante:{
        type: DataTypes.STRING
    },
    fecha_adopcion: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
        
    },
   
},{
    underscored: true
});

Adopcion.belongsTo(Mascota, {as: 'mascota', targetKey: 'id'});

export {Adopcion}