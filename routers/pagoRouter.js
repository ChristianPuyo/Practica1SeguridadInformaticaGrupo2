const {Router}=require("express");
const {createRegistroPago,getRegistroPago,updateRegistroPago,deleteRegistroPago}=require("../controllers/pagoControllers");
const { emit } = require("nodemon");
const registroPagoRouter=Router();

registroPagoRouter.post("/",async(req,res)=>{
    console.log("Thi is the pay register:", req.body);
    
    const {dni,MotivoPago,Monto,fecha,estadoPago,codigoPago}=req.body;
    try {
        const registroPago=await createRegistroPago(dni,MotivoPago,Monto,fecha,estadoPago,codigoPago);
            res.status(200).json(registroPago);
    } catch (error) {
        res.status(400).json({error:error.message});       
    }
});
registroPagoRouter.get("/",async(req,res)=>{
    try {
        let registroPago=await getRegistroPago();
        res.status(200).json(registroPago)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
})
registroPagoRouter.put("/:id",async(req,res)=>{
    const {id}=req.params
    const {idEstudiante,MotivoPago,Monto,fecha,estadoPago}=req.body;
    try {
        const updatedRegistroPago= await updateRegistroPago(id,idEstudiante,MotivoPago,Monto,fecha,estadoPago);
        res.status(200).json(updatedRegistroPago)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
})

registroPagoRouter.delete('/:id',async(req,res)=>{
    const {id}=req.params
    try {
        await deleteRegistroPago(id);
        res.status(200).json("eliminado")
    } catch (error) {
        res.status(400).json({error: error.message})
    }
});



module.exports = registroPagoRouter;

