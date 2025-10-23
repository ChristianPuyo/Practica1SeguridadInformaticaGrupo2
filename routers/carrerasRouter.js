const {Router}=require("express");
const {createCarrera,getCarreras,updateCarrera,deleteCarreras}=require("../controllers/carrerasControllers");
const { emit } = require("nodemon");
const carrerasRouter=Router();

carrerasRouter.post("/",async(req,res)=>{
    const {nombre}=req.body;
    try {
        const Carreras=await createCarreras(nombre);
            res.status(200).json(Carreras);
    } catch (error) {
        res.status(400).json({error:error.message});       
    }
});
carrerasRouter.get("/",async(req,res)=>{
    try {
        let Carreras=await getCarreras();
        res.status(200).json(Carreras)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
})
carrerasRouter.put("/:id",async(req,res)=>{
    const {id}=req.params
    const {nombre}=req.body;
    try {
        const updatedCarreras= await updateCarreras(id,nombre);
        res.status(200).json(updatedCarreras)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
})

carrerasRouter.delete('/:id',async(req,res)=>{
    const {idCarrera}=req.params
    try {
        await deleteCarreras(idCarrera);
        res.status(200).json("eliminado")
    } catch (error) {
        res.status(400).json({error: error.message})
    }
});



module.exports = carrerasRouter;