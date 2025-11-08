const express = require('express');
const cors = require('cors');
const ExperienceModel = require('./models/experienceModel');
const ExperienceController = require('./controllers/experienceController');
const createExperienceRoutes = require('./routes/experienceRoutes');

function createApp(pool) {
    const app = express();

    // Middlewares
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Inicializar modelo y controlador
    const experienceModel = new ExperienceModel(pool);
    const experienceController = new ExperienceController(experienceModel);

    // Rutas
    app.get('/', (req, res) => {
        res.json({
            message: 'API de Experiencias Profesionales - Jairo Osorio',
            version: '1.0.0',
            endpoints: {
                'GET /api/experiences': 'Obtener todas las experiencias',
                'GET /api/experiences/:id': 'Obtener una experiencia por ID',
                'POST /api/experiences': 'Crear una nueva experiencia',
                'PUT /api/experiences/:id': 'Actualizar una experiencia',
                'DELETE /api/experiences/:id': 'Eliminar una experiencia'
            }
        });
    });

    app.use('/api/experiences', createExperienceRoutes(experienceController));

    // Manejo de rutas no encontradas
    app.use((req, res) => {
        res.status(404).json({
            success: false,
            message: 'Ruta no encontrada'
        });
    });

    return app;
}

module.exports = createApp;