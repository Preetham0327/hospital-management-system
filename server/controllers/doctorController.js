const db = require('../config/db');

exports.getDoctors = async (req, res) => {
    const { department } = req.query;
    try {
        let query = `
            SELECT d.*, dept.name as department_name 
            FROM doctors d 
            LEFT JOIN departments dept ON d.department_id = dept.id
        `;
        let params = [];

        if (department) {
            query += ' WHERE d.department_id = ?';
            params.push(department);
        }

        query += ' ORDER BY d.name';

        const [rows] = await db.execute(query, params);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createDoctor = async (req, res) => {
    const { name, email, phone, department_id, qualification, experience, consultation_fee, working_hours, status } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const [result] = await db.execute(
            `INSERT INTO doctors (name, email, phone, department_id, qualification, experience, consultation_fee, working_hours, status, image_url) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, email, phone, department_id, qualification, experience, consultation_fee, working_hours, status, image_url]
        );
        res.status(201).json({ success: true, data: { id: result.insertId, ...req.body, image_url } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateDoctor = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, department_id, qualification, experience, consultation_fee, working_hours, status } = req.body;
    let image_url = req.body.image_url;

    if (req.file) {
        image_url = `/uploads/${req.file.filename}`;
    }

    try {
        await db.execute(
            `UPDATE doctors SET name=?, email=?, phone=?, department_id=?, qualification=?, experience=?, consultation_fee=?, working_hours=?, status=?, image_url=? 
             WHERE id=?`,
            [name, email, phone, department_id, qualification, experience, consultation_fee, working_hours, status, image_url, id]
        );
        res.json({ success: true, message: 'Doctor updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteDoctor = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM doctors WHERE id = ?', [id]);
        res.json({ success: true, message: 'Doctor deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
