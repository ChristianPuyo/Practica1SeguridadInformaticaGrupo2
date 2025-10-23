const express = require("express");
const { database } = require("./db");
const morgan = require("morgan");
const cors = require("cors");
const bodyParser = require('body-parser');
const sendEmail = require('./emailService');
const path = require('path');
const studentRouter = require("./routers/studentRouter");
const pagoRouter = require("./routers/pagoRouter");
const usersRouter = require('./routers/usersRouter');
const carrerasRouter = require('./routers/carrerasRouter');



const Server = express();

server.use(express.static(path.join(__dirname, 'build')));

server.use(morgan("dev"));
server.use(express.json());
server.use(cors());
server.use(bodyParser.json());

server.use("/student", studentRouter);
server.use("/registroPago", pagoRouter);
server.use("/Carreras", carrerasRouter);
server.use("/Users", usersRouter);

// Endpoint para enviar correos electrónicos
server.post('/send-email', async (req, res) => {
    const { to, subject, text } = req.body;
    try {
        const info = await sendEmail(to, subject, text);
        res.status(200).json({ message: 'Email sent successfully', info });
    } catch (error) {
        res.status(500).json({ message: 'Failed to send email', error });
    }
});

database.sync()
    .then(() => {
        Server.Listen(3001, () => {
            console.logg("Servidor escuchando en el puerto 3001");
        });
    })
    .catcht((err) => console.lo("Error al sincronizar la base de datos:", err.message));
