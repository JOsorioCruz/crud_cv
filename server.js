require('dotenv').config();
const { initializeDatabase } = require('./src/config/database');
const createApp = require('./src/app');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Inicializar base de datos
        const pool = await initializeDatabase();

        // Crear aplicación
        const app = createApp(pool);

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
            console.log(`📚 Documentación disponible en http://localhost:${PORT}`);
            console.log(`\n⚡ Endpoints disponibles:`);
            console.log(`   GET    http://localhost:${PORT}/api/experiences`);
            console.log(`   GET    http://localhost:${PORT}/api/experiences/:id`);
            console.log(`   POST   http://localhost:${PORT}/api/experiences`);
            console.log(`   PUT    http://localhost:${PORT}/api/experiences/:id`);
            console.log(`   DELETE http://localhost:${PORT}/api/experiences/:id\n`);
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        process.exit(1);
    }
}

startServer();