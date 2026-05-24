const db = require('../config/db');

exports.getStats = async (req, res) => {
    try {
        const [patients] = await db.execute('SELECT COUNT(*) as total FROM patients');
        const [doctors] = await db.execute('SELECT COUNT(*) as total FROM doctors');
        const [appointments] = await db.execute('SELECT COUNT(*) as total FROM appointments');
        const [today] = await db.execute('SELECT COUNT(*) as total FROM appointments WHERE appointment_date = CURDATE()');

        const [recentPatients] = await db.execute('SELECT * FROM patients ORDER BY created_at DESC LIMIT 5');

        res.json({
            success: true,
            data: {
                totalPatients: patients[0].total,
                totalDoctors: doctors[0].total,
                totalAppointments: appointments[0].total,
                todayAppointments: today[0].total,
                recentPatients
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getChartData = async (req, res) => {
    try {
        // Appointments by status
        const [byStatus] = await db.execute('SELECT status, COUNT(*) as count FROM appointments GROUP BY status');

        // Appointments last 7 days
        const [last7Days] = await db.execute(`
            SELECT appointment_date as date, COUNT(*) as count 
            FROM appointments 
            WHERE appointment_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            GROUP BY appointment_date
            ORDER BY appointment_date
        `);

        res.json({
            success: true,
            data: {
                byStatus,
                last7Days
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
