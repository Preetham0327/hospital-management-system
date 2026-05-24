const db = require('../config/db');

exports.getDepartments = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM departments ORDER BY name');
        res.json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createDepartment = async (req, res) => {
    const { name, description } = req.body;
    try {
        const [result] = await db.execute('INSERT INTO departments (name, description) VALUES (?, ?)', [name, description]);
        res.status(201).json({ success: true, data: { id: result.insertId, name, description } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateDepartment = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
        await db.execute('UPDATE departments SET name = ?, description = ? WHERE id = ?', [name, description, id]);
        res.json({ success: true, message: 'Department updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteDepartment = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM departments WHERE id = ?', [id]);
        res.json({ success: true, message: 'Department deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
