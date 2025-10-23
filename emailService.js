const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port:465,
  secure:true,
  auth: {
    user: 'frankpatrickcahuachichu@gmail.com', // Reemplaza con tu correo electrónico
    pass: 'ouodbjfurvbalftw' // Reemplaza con tu contraseña
  }
});

const sendEmail = (to, subject, text) => {
  const mailOptions = {
    from: 'frankpatrickcahuachichu@gmail.com', // Dirección de correo remitente
    to: to, // Dirección de correo destinatario
    subject: subject, // Asunto del correo
    text: text // Contenido del correo
   
  };

  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return reject(error);
      }
      resolve(info);
    });
  });
};

module.exports = sendEmail;
