const {DataTypes} = require("sequelize");

const StudentMode1 =(database)=>{
    database.define("Student",{
        dni:{
            type :DataTypes.STRING,
            primaryKey:true
        },
        idCarrera:{
            type: DataTypes.INTEGER,
            
            allowNull:false
        },
        
        firstName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        lastName:{
            type:DataTypes.STRING,
            allowNull:false
            },
        
        gender:{
            type :DataTypes.STRING,
            allowNull:false
        },
        age:{
            type:DataTypes.INTEGER,
            alowNull:false 
        },
        email:{
            type:DataTypes.STRING,
            allowNull:true
        } 
    },{timestamps : false })
        }
 

module.exports = StudentMode1;

