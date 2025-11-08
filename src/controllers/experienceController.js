class ExperienceController {
    constructor(experienceModel) {
        this.experienceModel = experienceModel;
    }

    // GET /api/experiences - Obtener todas las experiencias
    async getAllExperiences(req, res) {
        try {
            const experiences = await this.experienceModel.findAll();
            res.status(200).json({
                success: true,
                count: experiences.length,
                data: experiences
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener las experiencias',
                error: error.message
            });
        }
    }

    // GET /api/experiences/:id - Obtener una experiencia por ID
    async getExperienceById(req, res) {
        try {
            const { id } = req.params;
            const experience = await this.experienceModel.findById(id);

            if (!experience) {
                return res.status(404).json({
                    success: false,
                    message: `Experiencia con ID ${id} no encontrada`
                });
            }

            res.status(200).json({
                success: true,
                data: experience
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al obtener la experiencia',
                error: error.message
            });
        }
    }

    // POST /api/experiences - Crear una nueva experiencia
    async createExperience(req, res) {
        try {
            const { position, company, start_date, end_date, description, technologies } = req.body;

            // Validación básica
            if (!position || !company || !start_date || !description) {
                return res.status(400).json({
                    success: false,
                    message: 'Faltan campos requeridos: position, company, start_date, description'
                });
            }

            const experienceId = await this.experienceModel.create(req.body);
            const newExperience = await this.experienceModel.findById(experienceId);

            res.status(201).json({
                success: true,
                message: 'Experiencia creada exitosamente',
                data: newExperience
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al crear la experiencia',
                error: error.message
            });
        }
    }

    // PUT /api/experiences/:id - Actualizar una experiencia
    async updateExperience(req, res) {
        try {
            const { id } = req.params;

            // Verificar si existe
            const existingExperience = await this.experienceModel.findById(id);
            if (!existingExperience) {
                return res.status(404).json({
                    success: false,
                    message: `Experiencia con ID ${id} no encontrada`
                });
            }

            const affectedRows = await this.experienceModel.update(id, req.body);

            if (affectedRows === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'No se realizaron cambios'
                });
            }

            const updatedExperience = await this.experienceModel.findById(id);

            res.status(200).json({
                success: true,
                message: 'Experiencia actualizada exitosamente',
                data: updatedExperience
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al actualizar la experiencia',
                error: error.message
            });
        }
    }

    // DELETE /api/experiences/:id - Eliminar una experiencia
    async deleteExperience(req, res) {
        try {
            const { id } = req.params;

            // Verificar si existe
            const existingExperience = await this.experienceModel.findById(id);
            if (!existingExperience) {
                return res.status(404).json({
                    success: false,
                    message: `Experiencia con ID ${id} no encontrada`
                });
            }

            await this.experienceModel.delete(id);

            res.status(200).json({
                success: true,
                message: 'Experiencia eliminada exitosamente'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error al eliminar la experiencia',
                error: error.message
            });
        }
    }
}

module.exports = ExperienceController;