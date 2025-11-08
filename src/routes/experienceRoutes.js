const express = require('express');

function createExperienceRoutes(experienceController) {
    const router = express.Router();

    // Bind del controlador para mantener el contexto
    router.get('/', experienceController.getAllExperiences.bind(experienceController));
    router.get('/:id', experienceController.getExperienceById.bind(experienceController));
    router.post('/', experienceController.createExperience.bind(experienceController));
    router.put('/:id', experienceController.updateExperience.bind(experienceController));
    router.delete('/:id', experienceController.deleteExperience.bind(experienceController));

    return router;
}

module.exports = createExperienceRoutes;