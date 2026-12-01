const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Categoria = sequelize.define(
  'Categoria',
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descricao: {
      type: DataTypes.TEXT
    }
  },
  {
    tableName: 'Categorias',
    timestamps: true
  }
);

module.exports = Categoria;