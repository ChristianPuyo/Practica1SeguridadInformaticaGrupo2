import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { StudentContext } from './SelectContext';

const TablaRegistro = () => {
  const apiUrl = process.env.REACT_APP_API_URL;  
  const { state } = useContext(StudentContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  let navigate = useNavigate();

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await axios.get(apiUrl+'/registroPago');
        setPayments(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [state.selectedStudent]);

  const handleClickRegistro = (idStudent) => {
    navigate(`/registro/${idStudent}`);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Registro De Pagos</h2>
      <table>
        <thead>
          <tr className="bg-muted">
            <th className="px-4 py-3 text-left">Concepto del Pago</th>
            <th className="px-4 py-3 text-right">Monto Pagado</th>
            <th className="px-4 py-3 text-center">Estado del Pago</th>
            <th className="px-4 py-3 text-center"></th>
          </tr>
        </thead>
        <tbody>
          {payments
            .filter(payment => payment.idEstudiante === state.selectedStudent)
            .map(payment => (
              <tr className="border-b" key={payment.idPago}>
                <td className="px-4 py-3">{payment.MotivoPago}</td>
                <td className="px-4 py-3 text-right">{payment.Monto}</td>
                <td className="px-4 py-3 text-center">{payment.estadoPago}</td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => handleClickRegistro(payment.idEstudiante)}>Más Detalles</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default TablaRegistro;
