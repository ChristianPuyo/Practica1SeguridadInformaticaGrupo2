import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../../Views/Header';
import Style from './Tabla.module.css';
import EmailForm from '../Email/Email';
import { useParams, useNavigate } from 'react-router-dom';
import Pago from './Pago';
const apiUrl = process.env.REACT_APP_API_URL; 

const RegistroPago = () => {
  const { idStudent } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPagoId, setSelectedPagoId] = useState(null); // State to store selected pago ID

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [studentResponse, paymentsResponse] = await Promise.all([
          axios.get(`${apiUrl}/Student`),
          axios.get(`${apiUrl}/registroPago`)
        ]);
        setStudent(studentResponse.data);
        setPayments(paymentsResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRealizarPago = (idPago) => {
    setSelectedPagoId(idPago); // Set the selected pago ID
    console.log(`Realizar pago para ID Pago: ${idPago}`);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <Header />
      
      <div className={Style.container}>
        {payments.map(payment => {
          if(payment.idEstudiante === Number(idStudent)){
            const date = new Date(payment.fecha);
            const formattedDate = date.toISOString().split('T')[0];
            return(
              <div className={Style.card} key={payment.idPago}>
                <div className={Style.card_body}>
                  <p><strong>ID Pago:</strong> {payment.idPago}</p>
                  <p><strong>ID Estudiante:</strong> {payment.idEstudiante}</p>
                  <p><strong>Fecha:</strong> {formattedDate}</p>
                  <p><strong>Motivo del Pago:</strong> {payment.MotivoPago}</p>
                  <p><strong>Monto Pagado:</strong> {payment.Monto}</p>
                  <p><strong>Estado del Pago:</strong> {payment.estadoPago}</p>
                </div>
                <div className={Style.card_footer}>
                  <div className={Style.btn_registro}>
                    <button className={Style.a} onClick={() => handleRealizarPago(payment.idPago)}>
                      Realizar Pago
                    </button>
                  </div>
                </div>
              </div>
            )
          }
        })}
      </div>
      <EmailForm />
      {selectedPagoId && <Pago idPago={selectedPagoId} />} {/* Render Pago component only if selectedPagoId is set */}
    </div>
  );
};

export default RegistroPago;
