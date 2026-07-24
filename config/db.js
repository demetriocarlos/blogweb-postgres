const { Sequelize } = require('sequelize');
require('dotenv').config();


const sequelize = new Sequelize(process.env.DATABASE_URL);

const connectToDatabase = async () => {
    try{
        await sequelize.authenticate();
        console.log('Conexión a la base de datos establecida exitosamente.');
    }catch(error){
        console.error('No se pudo conectar a la base de datos:', error);
    }
}

module.exports = {sequelize, connectToDatabase};
