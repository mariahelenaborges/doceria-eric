const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Ingrediente = sequelize.define(
  'Ingrediente',
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    unidadeMedida: {
      type: DataTypes.STRING,
      allowNull: false
    },
    quantidadeEstoque: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    }
  },
  {
    tableName: 'Ingredientes',
    timestamps: true
  }
);

module.exports = Ingrediente;
