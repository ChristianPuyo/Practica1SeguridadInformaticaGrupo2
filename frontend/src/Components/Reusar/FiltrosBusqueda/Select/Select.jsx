import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import style from './Select.module.css';
import Header from '../../../../Views/Header';
import { StudentContext } from './SelectContext';
const apiUrl = process.env.REACT_APP_API_URL; 

function Select({ children }) {
  const { state, dispatch } = useContext(StudentContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(apiUrl+'/Student');
        dispatch({ type: 'SET_STUDENTS', payload: response.data });
        setFilteredStudents(response.data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };
    fetchStudents();
  }, [dispatch]);

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    setIsDropdownVisible(true);
    setFilteredStudents(
      state.students.filter(student =>
        `${student.firstName} ${student.lastName}`
          .toLowerCase()
          .includes(term.toLowerCase())
      )
    );
  };

  const handleOptionClick = (student) => {
    dispatch({ type: 'SELECT_STUDENT', payload: student.idEstudiante });
    setSearchTerm(`   ${student.firstName} ${student.lastName}`);
    setIsDropdownVisible(false);
  };

  const handleBlur = () => {
    setTimeout(() => setIsDropdownVisible(false), 200);
  };

  return (
    <div>
      <Header />
      <div className={style.container}>
        <div>
          <h2 className={style.text}>Selecciona un estudiante:</h2>
          <input
            type="text"
            placeholder="   Buscar estudiante..."
            value={searchTerm}
            onChange={handleSearchChange}
            onFocus={() => setIsDropdownVisible(true)}
            onBlur={handleBlur}
            className={style.input}
          />
          {isDropdownVisible && (
            <div className={style.list}>
              <ul className={style.ul}>
                {filteredStudents.map((student) => (
                  <li
                    key={student.idEstudiante}
                    onClick={() => handleOptionClick(student)}
                    className={style.li}
                  >
                    {student.firstName} {student.lastName}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
        </div>
      </div>
      {children}
    </div>
  );
}

export default Select;
