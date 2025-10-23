const {DataTypes} = require("sequelize");

const registroPago =(database)=>{
    dataBase.define("registroPago",{
        idPago:{
            type: DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        dni:{
            type: DataTypes.INTEGER,
            allowNull:false
        },
        MotivoPago:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Monto:{
            type: DataTypes.DOUBLE,
            allowNull:false
        },
        fecha:{
            type: DataTypes.STRING, 
            allowNull:false
        },
        estadoPago:{
            type:DataTypes.BOOLEAN,
            
        },
        codigoPago:{
            type:DataTypes.STRING,
            allowNull:true
        },

        
    },{timestamps : false })
        }
 

module.exports = registroPago;

