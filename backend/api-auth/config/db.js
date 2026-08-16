const mysql = require('mysql2'); // Importa el módulo mysql2 para conectarse a la base de datos MySQL

const conexion = mysql.createConnection({ // Crea una conexión a la base de datos MySQL utilizando las variables de entorno definidas en el archivo .env
    host: process.env.DB_HOST, // Dirección del host de la base de datos MySQL
    user: process.env.DB_USER, // Nombre de usuario para conectarse a la base de datos MySQL
    password: process.env.DB_PASSWORD, // Contraseña para conectarse a la base de datos MySQL
    database: process.env.DB_NAME, // Nombre de la base de datos MySQL a la que se desea conectar
    port: process.env.DB_PORT // Puerto de la base de datos MySQL
});

conexion.connect ((error)=>{ // Intenta establecer la conexión a la base de datos MySQL y maneja cualquier error que pueda ocurrir durante el proceso
    if (error){ // Verifica si hay un error al conectar a la base de datos
        console.error('Error al conectar a la base de datos:', error); // Muestra un mensaje de error en la consola si ocurre un error al conectar a la base de datos
        return;
    } else{
        console.log('Conexión exitosa a la base de datos'); // Muestra un mensaje en la consola si la conexión a la base de datos es exitosa
    }
    
});
 module.exports = conexion; // Exporta la conexión a la base de datos para que pueda ser utilizada en otros archivos del proyecto