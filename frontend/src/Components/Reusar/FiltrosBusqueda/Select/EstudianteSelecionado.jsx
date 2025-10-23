import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { StudentContext } from './SelectContext';
import Style from '../../Reusar/Student/ListStudent.module.css';
import style from './estudentSelect.module.css';
import TablaRegistro from './TablaRegistro'; // Asegúrate de importar el componente TablaRegistro

const apiUrl = process.env.REACT_APP_API_URL; 
const DisplayStudent = () => {
  const { state } = useContext(StudentContext);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTablaRegistro, setShowTablaRegistro] = useState(false);

  useEffect(() => {
    if (state.selectedStudent) {
      const fetchStudent = async () => {
        try {
          setLoading(true);
          const response = await axios.get(`${apiUrl}/Student`);
          setStudent(response.data);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching data:', error);
          setLoading(false);
        }
      };
      fetchStudent();
    } else {
      setStudent(null);
    }
  }, [state.selectedStudent]);

  const handleMostrarTabla = () => {
    setShowTablaRegistro(true);
  };

  if (loading) {
    return <div></div>;
  }

  return (
    <div className={style.container}>
      {student && student.map(student => {
        if (student.idEstudiante === state.selectedStudent) {
          return (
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
                  <a className={Style.a} onClick={handleMostrarTabla}>Registro</a>
                </div>
              </div>
            </div>
          );
        }
        return null;
      })}
      {showTablaRegistro && <TablaRegistro />}
    </div>
  );
};

export default DisplayStudent;
