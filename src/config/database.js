const mysql = require('mysql2/promise');
require('dotenv').config();

// Configuración de la conexión
const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

// Función para crear la base de datos si no existe
async function createDatabaseIfNotExists() {
    let connection;
    try {
        // Conectar sin especificar base de datos
        connection = await mysql.createConnection(dbConfig);

        // Crear base de datos si no existe
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✅ Base de datos '${process.env.DB_NAME}' verificada/creada`);

        await connection.end();
    } catch (error) {
        console.error('❌ Error al crear la base de datos:', error);
        throw error;
    }
}

// Función para crear la tabla si no existe
async function createTableIfNotExists(pool) {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS experiences (
                id INT AUTO_INCREMENT PRIMARY KEY,
                position VARCHAR(255) NOT NULL,
                company VARCHAR(255) NOT NULL,
                start_date VARCHAR(50) NOT NULL,
                end_date VARCHAR(50),
                description TEXT NOT NULL,
                technologies TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;

        await pool.query(createTableQuery);
        console.log('✅ Tabla "experiences" verificada/creada');
    } catch (error) {
        console.error('❌ Error al crear la tabla:', error);
        throw error;
    }
}

// Crear el pool de conexiones
async function initializeDatabase() {
    try {
        // Primero crear la base de datos
        await createDatabaseIfNotExists();

        // Luego crear el pool con la base de datos especificada
        const pool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: process.env.DB_PORT,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        // Crear la tabla si no existe
        await createTableIfNotExists(pool);

        console.log('✅ Conexión a MySQL establecida correctamente');
        return pool;
    } catch (error) {
        console.error('❌ Error al inicializar la base de datos:', error);
        throw error;
    }
}

module.exports = { initializeDatabase };