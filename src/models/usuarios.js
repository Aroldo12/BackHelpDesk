import { DataTypes } from "sequelize";
import { database } from "../database/index.js";

 const Usuario = database.define("usuarios", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true, 
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, 
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  perfil: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [["admin", "usuario", "moderador"]], 
    },
  },
});

export default Usuario;