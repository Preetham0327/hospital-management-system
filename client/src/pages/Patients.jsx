import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Modal, Button, Form } from 'react-bootstrap';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', dob: '', gender: 'Male', address: '', emergency_contact: '', medical_history: ''
    });

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async (query = '') => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/api/patients?search=${query}`);
            setPatients(data.data);
        } catch (error) {
            toast.error('Error fetching patients');
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        fetchPatients(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/patients', formData);
            if (data.success) {
                toast.success('Patient added successfully');
                setShowModal(false);
                fetchPatients();
                setFormData({ name: '', email: '', phone: '', dob: '', gender: 'Male', address: '', emergency_contact: '', medical_history: '' });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error adding patient');
        }
    };

    return (
        <div className="fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Patient Management</h3>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-success" onClick={() => exportToExcel(patients, 'patients_report')}>
                        <i className="bi bi-file-earmark-excel me-1"></i> Excel
                    </button>
                    <button className="btn btn-outline-danger" onClick={() => exportToPDF('Hospital Patients Report', ['Name', 'Email', 'Phone', 'Gender'], patients.map(p => [p.name, p.email, p.phone, p.gender]), 'patients_report')}>
                        <i className="bi bi-file-earmark-pdf me-1"></i> PDF
                    </button>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                        <i className="bi bi-plus-lg me-2"></i> Register New Patient
                    </button>
                </div>
            </div>

            <div className="glass-card p-4">
                <div className="mb-4">
                    <div className="input-group" style={{ maxWidth: '400px' }}>
                        <span className="input-group-text bg-transparent border-end-0">
                            <i className="bi bi-search text-primary"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search by name, email or phone..."
                            value={search}
                            onChange={handleSearch}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Patient Name</th>
                                    <th>Contact Info</th>
                                    <th>Gender</th>
                                    <th>Date of Birth</th>
                                    <th>Registration Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {patients.map(p => (
                                    <tr key={p.id}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-2 me-3" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    {p.name.charAt(0)}
                                                </div>
                                                <span className="fw-medium">{p.name}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <small className="d-block"><i className="bi bi-telephone-outbound me-1 text-muted"></i>{p.phone}</small>
                                            <small className="d-block"><i className="bi bi-envelope me-1 text-muted"></i>{p.email}</small>
                                        </td>
                                        <td>{p.gender}</td>
                                        <td>{new Date(p.dob).toLocaleDateString()}</td>
                                        <td>{new Date(p.created_at).toLocaleDateString()}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-eye"></i></button>
                                            <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Add Patient Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-0 pb-0">
                    <Modal.Title className="fw-bold">Register New Patient</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body className="p-4">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Full Name</Form.Label>
                                    <Form.Control required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Enter full name" />
                                </Form.Group>
                            </div>
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Email</Form.Label>
                                    <Form.Control type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="name@email.com" />
                                </Form.Group>
                            </div>
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Phone Number</Form.Label>
                                    <Form.Control required type="text" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 234 567 890" />
                                </Form.Group>
                            </div>
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Date of Birth</Form.Label>
                                    <Form.Control required type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} />
                                </Form.Group>
                            </div>
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Gender</Form.Label>
                                    <Form.Select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </Form.Select>
                                </Form.Group>
                            </div>
                            <div className="col-md-6">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Emergency Contact</Form.Label>
                                    <Form.Control type="text" value={formData.emergency_contact} onChange={(e) => setFormData({ ...formData, emergency_contact: e.target.value })} placeholder="Name/Phone" />
                                </Form.Group>
                            </div>
                            <div className="col-12">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Address</Form.Label>
                                    <Form.Control as="textarea" rows={2} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder="Full address" />
                                </Form.Group>
                            </div>
                            <div className="col-12">
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Medical History</Form.Label>
                                    <Form.Control as="textarea" rows={2} value={formData.medical_history} onChange={(e) => setFormData({ ...formData, medical_history: e.target.value })} placeholder="Any allergies, previous conditions, etc." />
                                </Form.Group>
                            </div>
                        </div>
                    </Modal.Body>
                    <Modal.Footer className="border-0 pt-0">
                        <Button variant="light" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" type="submit">Register Patient</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Patients;
