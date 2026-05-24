import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Modal, Button, Form, Row, Col, Card, Badge } from 'react-bootstrap';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterDept, setFilterDept] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', department_id: '', qualification: '', experience: '', consultation_fee: '', working_hours: '', status: 'Available'
    });

    useEffect(() => {
        fetchDoctors();
        fetchDepartments();
    }, [filterDept]);

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/api/doctors?department=${filterDept}`);
            setDoctors(data.data);
        } catch (error) {
            toast.error('Error fetching doctors');
        }
        setLoading(false);
    };

    const fetchDepartments = async () => {
        try {
            const { data } = await axios.get('/api/departments');
            setDepartments(data.data);
        } catch (error) { }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('/api/doctors', formData);
            if (data.success) {
                toast.success('Doctor added successfully');
                setShowModal(false);
                fetchDoctors();
                setFormData({ name: '', email: '', phone: '', department_id: '', qualification: '', experience: '', consultation_fee: '', working_hours: '', status: 'Available' });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error adding doctor');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Available': return <Badge bg="success" className="bg-opacity-10 text-success fw-medium">Available</Badge>;
            case 'Busy': return <Badge bg="warning" className="bg-opacity-10 text-warning fw-medium">Busy</Badge>;
            case 'On Leave': return <Badge bg="danger" className="bg-opacity-10 text-danger fw-medium">On Leave</Badge>;
            default: return <Badge bg="secondary" className="bg-opacity-10 text-secondary fw-medium">{status}</Badge>;
        }
    };

    return (
        <div className="fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold mb-0">Our Doctors</h3>
                    <p className="text-muted small">Manage medical staff and availability</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-plus-lg me-2"></i> Add New Doctor
                </button>
            </div>

            <div className="mb-4">
                <div className="d-flex gap-2">
                    <button
                        className={`btn btn-sm px-3 rounded-pill ${filterDept === '' ? 'btn-primary' : 'btn-white glass-card text-muted'}`}
                        onClick={() => setFilterDept('')}
                    >All</button>
                    {departments.map(dept => (
                        <button
                            key={dept.id}
                            className={`btn btn-sm px-3 rounded-pill ${filterDept == dept.id ? 'btn-primary' : 'btn-white glass-card text-muted'}`}
                            onClick={() => setFilterDept(dept.id)}
                        >{dept.name}</button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <Row className="g-4">
                    {doctors.map(doc => (
                        <Col md={3} key={doc.id}>
                            <Card className="glass-card border-0 h-100">
                                <Card.Body className="text-center p-4">
                                    <div className="mb-3">
                                        {doc.image_url ? (
                                            <img src={doc.image_url} alt={doc.name} className="rounded-circle shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                                        ) : (
                                            <div className="rounded-circle bg-primary bg-opacity-10 text-primary mx-auto d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                                                {doc.name.charAt(0)}
                                            </div>
                                        )}
                                    </div>
                                    <h5 className="fw-bold mb-1">{doc.name}</h5>
                                    <p className="text-primary small fw-semibold mb-2">{doc.department_name}</p>
                                    <div className="mb-3">{getStatusBadge(doc.status)}</div>
                                    <hr />
                                    <div className="text-start mb-3">
                                        <small className="text-muted d-block mb-1"><i className="bi bi-mortarboard me-2"></i>{doc.qualification}</small>
                                        <small className="text-muted d-block mb-1"><i className="bi bi-briefcase me-2"></i>{doc.experience} Years Exp.</small>
                                        <small className="text-muted d-block"><i className="bi bi-clock me-2"></i>{doc.working_hours}</small>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <Button variant="outline-primary" size="sm" className="w-100">Edit</Button>
                                        <Button variant="outline-info" size="sm" className="w-100">Profile</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            {/* Add Doctor Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton className="border-0">
                    <Modal.Title className="fw-bold">Add New Doctor</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body className="p-4">
                        <Row className="g-3">
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Doctor Name</Form.Label>
                                    <Form.Control required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Dr. John Doe" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Department</Form.Label>
                                    <Form.Select required value={formData.department_id} onChange={e => setFormData({ ...formData, department_id: e.target.value })}>
                                        <option value="">Select Department</option>
                                        {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Email</Form.Label>
                                    <Form.Control required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="doctor@hospital.com" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Phone</Form.Label>
                                    <Form.Control required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 234 567 890" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Qualification</Form.Label>
                                    <Form.Control required value={formData.qualification} onChange={e => setFormData({ ...formData, qualification: e.target.value })} placeholder="MBBS, MD" />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Experience (Yrs)</Form.Label>
                                    <Form.Control type="number" value={formData.experience} onChange={e => setFormData({ ...formData, experience: e.target.value })} />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Consultation Fee</Form.Label>
                                    <Form.Control type="number" value={formData.consultation_fee} onChange={e => setFormData({ ...formData, consultation_fee: e.target.value })} />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Working Hours</Form.Label>
                                    <Form.Control value={formData.working_hours} onChange={e => setFormData({ ...formData, working_hours: e.target.value })} placeholder="09:00 - 17:00" />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group>
                                    <Form.Label className="small fw-bold">Initial Status</Form.Label>
                                    <Form.Select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                        <option>Available</option>
                                        <option>Busy</option>
                                        <option>On Leave</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer className="border-0">
                        <Button variant="light" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" type="submit">Save Doctor</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Doctors;
