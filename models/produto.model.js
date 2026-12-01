const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Produto = sequelize.define(
  'Produto',
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    preco: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    descricao: {
      type: DataTypes.TEXT
    }
  },
  {
    tableName: 'Produtos',
    timestamps: true
  }
);

module.exports = Produto;