const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Cliente = sequelize.define(
  'Cliente',
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    telefone: {
      type: DataTypes.STRING
    },
    email: {
      type: DataTypes.STRING
    }
  },
  {
    tableName: 'Clientes',
    timestamps: true
  }
);

module.exports = Cliente;
