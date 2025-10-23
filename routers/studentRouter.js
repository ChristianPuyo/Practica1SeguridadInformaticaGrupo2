const { Router } = require("express");
const { createStudent, getStudents, updateStudent, deleteStudent } = require("../controllers/studentControllers");

const studentRouter = Router();

studentRouter.post("/", async (req, res) => {
    const { idCarrera, firstName, lastName, dni, gender, age, email } = req.body;
    try {
        const newStudent = await createStudent(idCarrera, firstName, lastName, dni, gender, age, email);
        res.status(200).json(newStudent);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

studentRouter.get("/", async (req, res) => {
    try {
        const students = await getStudents();
        res.status(200).json(students);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

studentRouter.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { idCarrera, firstName, lastName, dni, gender, age, email } = req.body;
    try {
        const updatedStudent = await updateStudent(id, idCarrera, firstName, lastName, dni, gender, age, email);
        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

studentRouter.delete("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await deleteStudent(id);
        res.status(200).json({ message: "Estudiante eliminado" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = studentRouter;
