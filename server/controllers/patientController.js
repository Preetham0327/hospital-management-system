const db = require('../config/db');

exports.getPatients = async (req, res) => {
    const { search } = req.query;
    try {
        let query = 'SELECT * FROM patients';
        let params = [];

        if (search) {
            query += ' WHERE name LIKE ? OR phone LIKE ? OR email LIKE ?';
            params = [`%${search}%`, `%${search}%`, `%${search}%`];
        }

        query += ' ORDER BY created_at DESC';

        const [rows] = await db.execute(query, params);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getPatientById = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM patients WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ success: false, message: 'Patient not found' });

        // Get medical history/appointments too
        const [appointments] = await db.execute(`
            SELECT a.*, d.name as doctor_name 
            FROM appointments a 
            JOIN doctors d ON a.doctor_id = d.id 
            WHERE a.patient_id = ? 
            ORDER BY a.appointment_date DESC`, [req.params.id]);

        res.json({ success: true, data: { ...rows[0], appointments } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createPatient = async (req, res) => {
    const { name, email, phone, dob, gender, address, emergency_contact, medical_history } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        const [result] = await db.execute(
            `INSERT INTO patients (name, email, phone, dob, gender, address, emergency_contact, medical_history, image_url) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, email, phone, dob, gender, address, emergency_contact, medical_history, image_url]
        );
        res.status(201).json({ success: true, data: { id: result.insertId, ...req.body, image_url } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updatePatient = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone, dob, gender, address, emergency_contact, medical_history } = req.body;
    let image_url = req.body.image_url;

    if (req.file) {
        image_url = `/uploads/${req.file.filename}`;
    }

    try {
        await db.execute(
            `UPDATE patients SET name=?, email=?, phone=?, dob=?, gender=?, address=?, emergency_contact=?, medical_history=?, image_url=? 
             WHERE id=?`,
            [name, email, phone, dob, gender, address, emergency_contact, medical_history, image_url, id]
        );
        res.json({ success: true, message: 'Patient updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deletePatient = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM patients WHERE id = ?', [id]);
        res.json({ success: true, message: 'Patient deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
