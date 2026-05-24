const db = require('../config/db');

exports.getAppointments = async (req, res) => {
    const { doctor_id, patient_id, status, date } = req.query;
    try {
        let query = `
            SELECT a.*, p.name as patient_name, d.name as doctor_name, dept.name as department_name
            FROM appointments a
            JOIN patients p ON a.patient_id = p.id
            JOIN doctors d ON a.doctor_id = d.id
            LEFT JOIN departments dept ON d.department_id = dept.id
        `;
        let params = [];
        let conditions = [];

        if (doctor_id) { conditions.push('a.doctor_id = ?'); params.push(doctor_id); }
        if (patient_id) { conditions.push('a.patient_id = ?'); params.push(patient_id); }
        if (status) { conditions.push('a.status = ?'); params.push(status); }
        if (date) { conditions.push('a.appointment_date = ?'); params.push(date); }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY a.appointment_date DESC, a.appointment_time DESC';

        const [rows] = await db.execute(query, params);
        res.json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createAppointment = async (req, res) => {
    const { patient_id, doctor_id, appointment_date, appointment_time, reason } = req.body;

    try {
        // Prevent double booking for the same doctor at the same time
        const [existing] = await db.execute(
            'SELECT id FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != "Cancelled"',
            [doctor_id, appointment_date, appointment_time]
        );

        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Time slot already booked for this doctor' });
        }

        const [result] = await db.execute(
            'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason) VALUES (?, ?, ?, ?, ?)',
            [patient_id, doctor_id, appointment_date, appointment_time, reason]
        );

        res.status(201).json({ success: true, data: { id: result.insertId, ...req.body, status: 'Pending' } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateAppointmentStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await db.execute('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
        res.json({ success: true, message: `Appointment marked as ${status}` });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteAppointment = async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM appointments WHERE id = ?', [id]);
        res.json({ success: true, message: 'Appointment deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
