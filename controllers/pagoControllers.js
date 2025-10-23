const {registroPago} = require("../db");
   
const createRegistroPago = async(dni,MotivoPago,Monto,fecha,estadoPago,codigoPago) =>{
    const newRegistroPago = await registroPago.create({dni,MotivoPago,Monto,fecha,estadoPago,codigoPago})
    return newRegistroPago;
}
const getRegistroPago = async()=>{ 
  
    const RegistroPago= await registroPago.findAll();
    return RegistroPago;
}
const updateRegistroPago = async(idPago,idEstudiante,MotivoPago,Monto,fecha,estadoPago)=>{
    const findregistroPago = await registroPago.findByPk(idPago);

    const registroPagoUpdate = await findregistroPago.update({idEstudiante,MotivoPago,Monto,fecha,estadoPago});
    return registroPagoUpdate;
}
const deleteRegistroPago = async(idPago)=>{
    const RegistroPago = await registroPago.findByPk(idPago);
    await RegistroPago.destroy();
}
    


module.exports = {
    createRegistroPago,
    getRegistroPago,
    updateRegistroPago,
    deleteRegistroPago
}