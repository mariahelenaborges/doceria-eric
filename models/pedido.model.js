const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Pedido = sequelize.define(
  'Pedido',
  {
    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Pendente'
    },
    valorTotal: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0
    }
  },
  {
    tableName: 'Pedidos',
    timestamps: true
  }
);

module.exports = Pedido;
