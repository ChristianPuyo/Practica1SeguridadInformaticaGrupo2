const {Carreras} = require("../db");
   
const createCarreras = async(nombre) =>{
    const newCarreras = await Carreras.create({nombre})
    return newCarreras;
}
const getCarreras = async()=>{
  
    const carreras= await Carreras.findAll();
    return carreras;
}
const updateCarreras = async(idCarrera,nombre)=>{
    const findCarreras = await Carreras.findByPk(idCarrera);

    const carreras = await findCarreras.update({nombre});
    return carreras;
}
const deleteCarreras= async(idCarrera)=>{
    const carreras = await Carreras.findByPk(idCarrera);
    await carreras.destroy();
}
    


module.exports = {
    createCarreras,
    getCarreras,
    updateCarreras,
    deleteCarreras
}