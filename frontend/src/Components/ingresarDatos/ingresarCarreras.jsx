import axios from "axios";

const apiUrl = process.env.REACT_APP_API_URL; 
const Carreras = [
    {"nombre":"Produccion Agropecuaria"},
    {"nombre":"Mecatrónica Auntomotriz"},
    {"nombre":"manejo Forestal"},
    {"nombre":"Enfermeria Técnica"},
    {"nombre":"Electricidad Industrial"},
    {"nombre":"Desarrollo de Sistemas de Información"},
    {"nombre":"Construcción Civil"},
    {"nombre":"Contabilidad"},
    {"nombre":"Asistencia Administrativa"},
    {"nombre":"Administación de Operaciones Turísticas"},
    {"nombre":"Administración de Empresa"}
]


const RegistrarCarreras = () => {
    const handleSubmit = () => {
        Carreras.forEach(course => {
        axios.post(apiUrl+'/Carreras', course)
          .then(response => {
            console.log(`carreras  submitted successfully`, response);
          })
          .catch(error => {
            console.error(`There was an error submitting the carreras!`, error);
          });
      });
    };
  
    return (
      <div>
        <button onClick={handleSubmit}>Submit All Carreras</button>
      </div>
    );
  };
  
  export default RegistrarCarreras;