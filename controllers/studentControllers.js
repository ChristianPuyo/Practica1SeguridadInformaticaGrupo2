const { Student } = require("../db");

const createStudent = async (idCarrera, firstName, lastName, dni, gender, age, email) => {
    const newStudent = await Student.create({ idCarrera, firstName, lastName, dni, gender, age, email });
    return newStudent;
}

const getStudents = async () => {
    const students = await Student.findAll();
    return students;
}

const updateStudent = async (idEstudiante, idCarrera, firstName, lastName, dni, gender, age, email) => {
    const findStudent = await Student.findByPk(idEstudiante);
    if (!findStudent) {
        throw new Error("Estudiante no encontrado");
    }
    const studentUpdate = await findStudent.update({ idCarrera, firstName, lastName, dni, gender, age, email });
    return studentUpdate;
}

const deleteStudent = async (idEstudiante) => {
    const student = await Student.findByPk(idEstudiante);
    if (!student) {
        throw new Error("Estudiante no encontrado");
    }
    await student.destroy();
}

module.exports = {
    createStudent,
    getStudents,
    updateStudent,
    deleteStudent
}
