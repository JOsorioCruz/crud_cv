class ExperienceModel {
    constructor(pool) {
        this.pool = pool;
    }

    // Obtener todas las experiencias
    async findAll() {
        try {
            const [rows] = await this.pool.query(
                'SELECT * FROM experiences ORDER BY created_at DESC'
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }

    // Obtener una experiencia por ID
    async findById(id) {
        try {
            const [rows] = await this.pool.query(
                'SELECT * FROM experiences WHERE id = ?',
                [id]
            );
            return rows[0];
        } catch (error) {
            throw error;
        }
    }

    // Crear una nueva experiencia
    async create(experienceData) {
        try {
            const { position, company, start_date, end_date, description, technologies } = experienceData;
            const [result] = await this.pool.query(
                'INSERT INTO experiences (position, company, start_date, end_date, description, technologies) VALUES (?, ?, ?, ?, ?, ?)',
                [position, company, start_date, end_date, description, technologies]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    }

    // Actualizar una experiencia
    async update(id, experienceData) {
        try {
            const { position, company, start_date, end_date, description, technologies } = experienceData;
            const [result] = await this.pool.query(
                'UPDATE experiences SET position = ?, company = ?, start_date = ?, end_date = ?, description = ?, technologies = ? WHERE id = ?',
                [position, company, start_date, end_date, description, technologies, id]
            );
            return result.affectedRows;
        } catch (error) {
            throw error;
        }
    }

    // Eliminar una experiencia
    async delete(id) {
        try {
            const [result] = await this.pool.query(
                'DELETE FROM experiences WHERE id = ?',
                [id]
            );
            return result.affectedRows;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = ExperienceModel;