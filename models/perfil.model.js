const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Perfil = sequelize.define(
  'Perfil',
  {
    telefone: {
      type: DataTypes.STRING
    },
    cargo: {
      type: DataTypes.STRING
    }
  },
  {
    tableName: 'Perfis',
    timestamps: true
  }
);

module.exports = Perfil;
