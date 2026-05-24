import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import { toast } from 'react-toastify';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resStats, resCharts] = await Promise.all([
                    axios.get('/api/analytics/stats'),
                    axios.get('/api/analytics/charts')
                ]);
                setStats(resStats.data.data);
                setChartData(resCharts.data.data);
                setLoading(false);
            } catch (error) {
                toast.error('Failed to load dashboard data');
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;

    const lineData = {
        labels: chartData?.last7Days.map(d => new Date(d.date).toLocaleDateString()) || [],
        datasets: [{
            label: 'Appointments',
            data: chartData?.last7Days.map(d => d.count) || [],
            borderColor: '#0d6efd',
            tension: 0.3,
            fill: true,
            backgroundColor: 'rgba(13, 110, 253, 0.1)'
        }]
    };

    const pieData = {
        labels: chartData?.byStatus.map(s => s.status) || [],
        datasets: [{
            data: chartData?.byStatus.map(s => s.count) || [],
            backgroundColor: ['#f1c40f', '#2ecc71', '#3498db', '#e74c3c'],
        }]
    };

    return (
        <div className="fade-in">
            <h3 className="fw-bold mb-4">Admin Dashboard</h3>

            <div className="row g-4 mb-5">
                <div className="col-md-3">
                    <div className="glass-card stats-card">
                        <div>
                            <p className="text-muted mb-1 small uppercase fw-bold">Total Patients</p>
                            <h2 className="mb-0 fw-bold">{stats?.totalPatients}</h2>
                        </div>
                        <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                            <i className="bi bi-people text-primary fs-3"></i>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="glass-card stats-card">
                        <div>
                            <p className="text-muted mb-1 small uppercase fw-bold">Total Doctors</p>
                            <h2 className="mb-0 fw-bold">{stats?.totalDoctors}</h2>
                        </div>
                        <div className="bg-info bg-opacity-10 p-3 rounded-circle">
                            <i className="bi bi-person-badge text-info fs-3"></i>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="glass-card stats-card">
                        <div>
                            <p className="text-muted mb-1 small uppercase fw-bold">Weekly Appointments</p>
                            <h2 className="mb-0 fw-bold">{stats?.totalAppointments}</h2>
                        </div>
                        <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                            <i className="bi bi-calendar-check text-success fs-3"></i>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="glass-card stats-card">
                        <div>
                            <p className="text-muted mb-1 small uppercase fw-bold">Today's Appointments</p>
                            <h2 className="mb-0 fw-bold">{stats?.todayAppointments}</h2>
                        </div>
                        <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                            <i className="bi bi-clock-history text-warning fs-3"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-md-8">
                    <div className="glass-card p-4">
                        <h5 className="fw-bold mb-4">Appointment Trends (Last 7 Days)</h5>
                        <Line data={lineData} options={{ responsive: true }} />
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="glass-card p-4">
                        <h5 className="fw-bold mb-4">Status Distribution</h5>
                        <Pie data={pieData} options={{ responsive: true }} />
                    </div>
                </div>
            </div>

            <div className="mt-5">
                <div className="glass-card p-4">
                    <h5 className="fw-bold mb-4">Recently Added Patients</h5>
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Joined Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats?.recentPatients.map(p => (
                                    <tr key={p.id}>
                                        <td className="fw-medium">{p.name}</td>
                                        <td>{p.phone}</td>
                                        <td>{new Date(p.created_at).toLocaleDateString()}</td>
                                        <td><span className="badge bg-success bg-opacity-10 text-success px-3">Active</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
