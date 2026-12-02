require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, { //process lê a variave do .env
  dialect: 'postgres', //dziz q o banco é postgres
  logging: false,
  dialectOptions: {
    ssl: { //garante q so aceite conexão criptografada
      require: true,
      rejectUnauthorized: false
    }
  }
});

module.exports = sequelize;