const {DataTypes} = require("sequelize");

const Carreras =(database)=>{
    database.define("Carreras",{
        idCarrera:{
            type: DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        nombre:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },{timestamps : false })
        }
 

module.exports = Carreras;

