const express = require('express');  // Importa Express
const cors = require('cors'); // Importa CORS
require('dotenv').config(); // Carga las variables de entorno desde el archivo .env

const conexion = require('./config/db'); // Importa la conexión a la base de datos desde el archivo db.js
const app = express(); // Crea una instancia de la aplicación Express
const PORT = 3000; // Puerto en el que se ejecutará el servidor


app.use(cors()); // Habilita CORS para todas las rutas
app.use(express.json()); // Middleware para parsear JSON en las solicitudes




app.get ("/usuario", (req, res)=>{
    res.json({
        nombre: "Juan",
        correo: "juanmanuelk@gmail.com",
    });
});

app.post ("/api/usuarios", (req, res)=>{
    const {documento, nombre,apellido, email, telefono, tipo_usuario, password } = req.body; // Desestructura los datos del cuerpo de la solicitud

    const sql = `INSERT INTO usuarios (documento, nombre, apellido, email, telefono, tipo_usuario, password) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const valores = [
        documento,
        nombre,
        apellido,
        email,
        telefono,
        tipo_usuario,
        password
    ];
    conexion.query(sql, valores, (error, results) => {
        if  (error){
            console.error('Error al insertar el usuario:', error);
            return res.status(500).json({ error: 'Error al insertar el usuario' }); // Muestra un mensaje de error en la consola si ocurre un error al insertar el usuario
        } else {
            console.log('Usuario insertado correctamente'); // Muestra un mensaje en la consola si el usuario es insertado correctamente
            res.status(201).json({ message: 'Usuario insertado correctamente', id: results.insertId }); // Devuelve un mensaje de éxito y el ID del usuario insertado
        }
    });
});


app.listen(PORT, () => { // Inicia el servidor y escucha en el puerto especificado
  console.log(`Server is running on port ${PORT}`); // Imprime un mensaje en la consola
});