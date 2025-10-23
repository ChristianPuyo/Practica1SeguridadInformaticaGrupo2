import React, { useState, useEffect } from 'react';
import axios from 'axios';
const apiUrl = process.env.REACT_APP_API_URL; 

const Pago = ({ idPago }) => {
  const [estadoPago, setEstadoPago] = useState('');
  const [nuevo,setNuevo]=useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEstadoPago = async () => {
      try {
        setLoading(true);
        // Fetch the estadoPago for the specific idPago
        const response = await axios.get(`${apiUrl}/registroPago`);
        setEstadoPago(response.data.estadoPago); // Assuming response.data.estadoPago is the current state
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    
      fetchEstadoPago();
    
  }, []);
  
  const handleInputChange = (event) => {
    setNuevo(event.target.value);
    
  };

  const handleSubmit = async (event) => {
    const newState=estadoPago.map(pago=>{
      if(pago.idPago==idPago){
        return({
          
          "idEstudiante":2,
          "MotivoPago":"Matrícula Semestre 3",
          "Monto":200.00,
          "fecha":"2023-06-21",
          "estadoPago":nuevo,
          "description":"Detalles"
          
        })
      }
    })
    event.preventDefault();
    try {
      setLoading(true);
      // Update the estadoPago for the specific idPago
      await axios.put(`${apiUrl}/registroPago/${idPago}`, { newState });
      alert('Estado de pago actualizado exitosamente!');
      // Optionally, you can redirect or perform other actions after successful update
    } catch (error) {
      console.error('Error updating data:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!idPago) return null; // If idPago is not set, don't render anything

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Actualizar Estado de Pago</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="estadoPago">Estado del Pago:</label>
          <input
            type="text"
            id="estadoPago"
            name="estadoPago"
            value={nuevo}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit">Actualizar Estado de Pago</button>
      </form>
    </div>
  );
};

export default Pago;

