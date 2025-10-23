import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Style from './ListStudent.module.css';
import Header from '../../Views/Header'
import { useHistory } from 'react-router-dom';
const apiUrl = process.env.REACT_APP_API_URL; 

function SelectStudent() {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [loading, setLoading] = useState(true);
  const [isComboBoxOpen, setIsComboBoxOpen] = useState(false);
  const [studentDetails, setStudentDetails] = useState([]);
  const [detailsLoading, setDetailsLoading] = useState(false);
  
  
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(apiUrl+'/Student');
        setStudents(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching students:', error);
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    const fetchStudentDetails = async () => {
     
        
        try {
          const response = await axios.get(`${apiUrl}/Student`);
          setStudentDetails(response.data);
          setDetailsLoading(false);
        } catch (error) {
          console.error('Error fetching student details:', error);
          setDetailsLoading(false);
        }
      
    };
    fetchStudentDetails();
  }, [selectedStudentId]);

  const handleSelectChange = (event) => {
    const selectedId = event.target.value;
    setSelectedStudentId(selectedId);
    setIsComboBoxOpen(false); // Cerrar el combo box después de seleccionar un estudiante
  };
  
  const toggleComboBox = () => {
    setIsComboBoxOpen(!isComboBoxOpen); // Cambiar el estado del combo box al hacer clic
  };

  return (
    <div className={Style.studentManager}>
      <Header/>
      <div className={Style.studentSelector}>
        <h2>Selecciona un estudiante:</h2>
        <div onClick={toggleComboBox} style={{ cursor: 'pointer' }}>
          <select value={selectedStudentId || ''} onChange={handleSelectChange} style={{ width: '200px' }} onClick={(e) => e.stopPropagation()}>
            <option value="">Selecciona un estudiante</option>
            {students.map((student) => (
              <option key={student.idEstudiante} value={student.idEstudiante}>
                {student.firstName} {student.lastName}
              </option>
            ))}
          </select>
        </div>
        
        {isComboBoxOpen && (
          <select value="" disabled="disabled" style={{ width: '200px' }}>
            <option value="">Selecciona un estudiante</option>
            {students.map((student) => (
              <option key={student.idEstudiante} value={student.idEstudiante}>
                {student.firstName} {student.lastName}
              </option>
            ))}
          </select>
        )}
      </div>
      <div >
        <h2>Detalles del estudiante:</h2>
          {
            studentDetails.map((student)=>{
              if(student.idEstudiante==selectedStudentId){
                return(
                  <div className={Style.card}>
                    <div className={Style.card_header}>
                      <img src="/" alt="Foto del estudiante" className={Style.profile_img} />
                    </div>
                    <div className={Style.card_body}>
                      <h2 className={Style.student_name}>
                        {student.firstName} {student.lastName}
                      </h2>
                      <p className={Style.student_info}>
                        <strong>ID:</strong> {student.idEstudiante}
                      </p>
                      <p className={Style.student_info}>
                        <strong>Edad:</strong> {student.age} años
                      </p>
                      <p className={Style.student_info}>
                        <strong>Correo:</strong> {student.email}
                      </p>
                      <p className={Style.student_info}>
                        <strong>DNI:</strong> {student.dni}
                      </p>
                    </div>
                    
                  </div>
                )
              }
            })
          }
          
        
      </div>
    </div>
  );
}

export default SelectStudent;
