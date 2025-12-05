import { DataTypes } from "sequelize";
import { database } from "../database/index.js";
import Usuario from "./usuarios.js";

 const Chamado = database.define("chamados", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  categoria: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  prioridade: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [["baixa", "media", "alta"]],
    },
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [["aberto", "em andamento", "fechado"]], 
    },
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: "id",
    },
  },
}, {
  timestamps: true, 
  createdAt: "criado_em",   
  updatedAt: "atualizado_em",
});

export default Chamado;