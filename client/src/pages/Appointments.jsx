import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Modal, Button, Form, Table, Badge } from 'react-bootstrap';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [filters, setFilters] = useState({ doctor_id: '', status: '', date: '' });
    const [formData, setFormData] = useState({
        patient_id: '', doctor_id: '', appointment_date: '', appointment_time: '', reason: ''
    });

    useEffect(() => {
        fetchAppointments();
        fetchPatients();
        fetchDoctors();
    }, [filters]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('/api/appointments', { params: filters });
            setAppointments(data.data);
        } catch (error) { toast.error('Error fetching appointments'); }
        setLoading(false);
    };

    const fetchPatients = async () => {
        const { data } = await axios.get('/api/patients');
        setPatients(data.data);
    };

    const fetchDoctors = async () => {
        const { data } = await axios.get('/api/doctors');
        setDoctors(data.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/appointments', formData);
            if (data.success) {
                toast.success('Appointment booked');
                setShowModal(false);
                fetchAppointments();
                setFormData({ patient_id: '', doctor_id: '', appointment_date: '', appointment_time: '', reason: '' });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error booking appointment');
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.patch(`/api/appointments/${id}/status`, { status });
            toast.info(`Appointment ${status}`);
            fetchAppointments();
        } catch (error) { toast.error('Error updating status'); }
    };

    const getStatusBadge = (status) => {
        const variants = { 'Pending': 'warning', 'Approved': 'info', 'Completed': 'success', 'Cancelled': 'danger' };
        return <Badge bg={variants[status]} className={`bg-opacity-10 text-${variants[status]} fw-medium`}>{status}</Badge>;
    };

    return (
        <div className="fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Appointments</h3>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-calendar-plus me-2"></i> Book Appointment
                </button>
            </div>

            <div className="glass-card p-4 mb-4">
                <div className="row g-3">
                    <div className="col-md-3">
                        <Form.Select value={filters.doctor_id} onChange={e => setFilters({ ...filters, doctor_id: e.target.value })}>
                            <option value="">All Doctors</option>
                            {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </Form.Select>
                    </div>
                    <div className="col-md-3">
                        <Form.Select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}>
                            <option value="">All Statuses</option>
                            <option>Pending</option>
                            <option>Approved</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </Form.Select>
                    </div>
                    <div className="col-md-3">
                        <Form.Control type="date" value={filters.date} onChange={e => setFilters({ ...filters, date: e.target.value })} />
                    </div>
                    <div className="col-md-3">
                        <button className="btn btn-outline-secondary w-100" onClick={() => setFilters({ doctor_id: '', status: '', date: '' })}>Reset Filters</button>
                    </div>
                </div>
            </div>

            <div className="glass-card p-4">
                {loading ? <div className="text-center p-4"><div className="spinner-border text-primary"></div></div> : (
                    <Table hover responsive align="middle">
                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Date & Time</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map(a => (
                                <tr key={a.id}>
                                    <td><span className="fw-medium">{a.patient_name}</span></td>
                                    <td><span className="text-primary">{a.doctor_name}</span><br /><small className="text-muted">{a.department_name}</small></td>
                                    <td>{new Date(a.appointment_date).toLocaleDateString()}<br /><small>{a.appointment_time}</small></td>
                                    <td>{getStatusBadge(a.status)}</td>
                                    <td>
                                        {a.status === 'Pending' && <button onClick={() => updateStatus(a.id, 'Approved')} className="btn btn-sm btn-success me-1"><i className="bi bi-check-lg"></i></button>}
                                        {a.status === 'Approved' && <button onClick={() => updateStatus(a.id, 'Completed')} className="btn btn-sm btn-info me-1 text-white"><i className="bi bi-clipboard-check"></i></button>}
                                        {a.status !== 'Cancelled' && a.status !== 'Completed' && <button onClick={() => updateStatus(a.id, 'Cancelled')} className="btn btn-sm btn-danger"><i className="bi bi-x-lg"></i></button>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton className="border-0">
                    <Modal.Title className="fw-bold">Book New Appointment</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body className="p-4">
                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-bold">Select Patient</Form.Label>
                            <Form.Select required value={formData.patient_id} onChange={e => setFormData({ ...formData, patient_id: e.target.value })}>
                                <option value="">Choose Patient...</option>
                                {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>)}
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-bold">Select Doctor</Form.Label>
                            <Form.Select required value={formData.doctor_id} onChange={e => setFormData({ ...formData, doctor_id: e.target.value })}>
                                <option value="">Choose Doctor...</option>
                                {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.status}</option>)}
                            </Form.Select>
                        </Form.Group>
                        <div className="row">
                            <div className="col-6">
                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-bold">Date</Form.Label>
                                    <Form.Control required type="date" value={formData.appointment_date} onChange={e => setFormData({ ...formData, appointment_date: e.target.value })} />
                                </Form.Group>
                            </div>
                            <div className="col-6">
                                <Form.Group className="mb-3">
                                    <Form.Label className="small fw-bold">Time</Form.Label>
                                    <Form.Control required type="time" value={formData.appointment_time} onChange={e => setFormData({ ...formData, appointment_time: e.target.value })} />
                                </Form.Group>
                            </div>
                        </div>
                        <Form.Group>
                            <Form.Label className="small fw-bold">Reason/Symptoms</Form.Label>
                            <Form.Control as="textarea" rows={2} value={formData.reason} onChange={e => setFormData({ ...formData, reason: e.target.value })} placeholder="Main complaints..." />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer className="border-0">
                        <Button variant="light" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" type="submit">Confirm Appointment</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Appointments;
