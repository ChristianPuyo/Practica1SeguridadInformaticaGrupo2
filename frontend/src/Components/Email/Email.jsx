// EmailForm.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useParams } from 'react-router-dom';

const MySwal = withReactContent(Swal);

const EmailForm = () => {
  const apiUrl = process.env.REACT_APP_API_URL; 
  const { idStudent } = useParams();
  const [to, setTo] = useState('');
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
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
  }, []);

  const subject = 'Deudas Pendientes';

  const getText = () => {
    if (!student) return '';

    const matchedStudent = student.find((student) => student.idEstudiante === Number(idStudent));

    if (matchedStudent) {
      return `Hola ${matchedStudent.name} 👋, Espero que estés bien. Te escribimos en nombre de la I.E.S.T.P. "SUIZA" para recordarte sobre el pago pendiente de 💰 con vencimiento el ⏰ . Adjunta encontrarás la factura correspondiente para tu referencia.`;
    }

    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(apiUrl+'/send-email', {
        to: to,
        subject: subject,
        text: getText(),
      });
      console.log('Response:', response.data);
      // Show success alert
      MySwal.fire({
        title: 'Enviado!',
        text: 'Tu correo fue enviado exitosamente',
        icon: 'success',
        timer: 5000,
        showConfirmButton: true,
      });
    } catch (error) {
      console.error('Error al enviar el correo electrónico:', error);
      MySwal.fire({
        title: 'Oops...!',
        text: 'Error al enviar el correo electrónico',
        icon: 'error',
        timer: 5000,
        showConfirmButton: true,
      });
    }
  };

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Destinatario"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        required
      />
      <button type="submit">Enviar Correo Electrónico</button>
    </form>
  );
};

export default EmailForm;
