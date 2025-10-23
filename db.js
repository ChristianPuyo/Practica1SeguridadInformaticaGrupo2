const {Sequelize}=require("sequelize");

const StudentMode1 = require("./models/Student");
const registroPago=require("./models/registroPagos");
const Users =require('./models/User')
const Carreras=require('./models/Carreras')

const DB_USER ='postgress';
const DB_PASSWORD='admin';
const DB_HOST = 'localhost:5432';

//ESTO ES PARA TRABAJAR LOCALMENTE
const database=New Sequelize(`postgre://${DB_USER}:${DB_PASSWOR}@${DB_HOS}/controlpago`,
{logging:false}); 

//ESTO ES PARA EL SERVIDOR EN PRODUCCIÓN    
// const database = new Sequelize(
//     `postgres://institu7_postgres:80+20ajedrezz@127.0.0.1:5432/institu7_controlpago`,
//     {logging: false} 
// )


StudentMode1(database);
registroPago(database);
Users(database);
Carreras(database); 



console.log(database.models)

module.exports={database,...database.models};
