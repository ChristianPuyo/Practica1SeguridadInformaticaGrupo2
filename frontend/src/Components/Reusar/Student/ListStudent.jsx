import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Style from "./ListStudent.module.css";
const apiUrl = process.env.REACT_APP_API_URL; 

function ListaStudent() {
  const [student, setStudent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await axios.get(apiUrl+'/Student');
        setStudent(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };
    fetchStudent();
  }, []);

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      {student.map(student => (
        <div className={Style.card} key={student.idEstudiante}>
          <div className={Style.card_header}>
            <img src="https://api.gekogamerz.com/api/obtener_portada/Dh4r0D_rAH6mxNmlqilkm7KC.webp" alt="Foto del estudiante" className="profile_img" />
          </div>
          <div className={Style.card_body}>
            <h2 className={Style.student_name}>{student.firstName} {student.lastName}</h2>
            <p className={Style.student_info}><strong>ID:</strong> {student.idEstudiante}</p>
            <p className={Style.student_info}><strong>Edad:</strong> {student.age} años</p>
            <p className={Style.student_info}><strong>Correo:</strong> {student.email}</p>
            <p className={Style.student_info}><strong>DNI:</strong> {student.dni}</p>
          </div>
          <div className={Style.card_footer}>
            <div className={Style.btn_registro}>
              <a className={Style.a}>Registro</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ListaStudent;
