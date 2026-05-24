import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Table, Button, Modal, Form } from 'react-bootstrap';

const Departments = () => {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '' });

    useEffect(() => { fetchDepartments(); }, []);

    const fetchDepartments = async () => {
        try {
            const { data } = await axios.get('/api/departments');
            setDepartments(data.data);
            setLoading(false);
        } catch (error) { toast.error('Error loading departments'); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/departments', formData);
            toast.success('Department created');
            setShowModal(false);
            fetchDepartments();
            setFormData({ name: '', description: '' });
        } catch (error) { toast.error('Check if department already exists'); }
    };

    return (
        <div className="fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Departments</h3>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-building-add me-2"></i> Add Department
                </button>
            </div>

            <div className="glass-card p-4">
                <Table hover align="middle">
                    <thead>
                        <tr>
                            <th>Department Name</th>
                            <th>Description</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map(d => (
                            <tr key={d.id}>
                                <td className="fw-bold text-primary">{d.name}</td>
                                <td className="text-muted">{d.description}</td>
                                <td className="text-end">
                                    <button className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-pencil"></i></button>
                                    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton className="border-0">
                    <Modal.Title className="fw-bold">Add New Department</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body className="p-4">
                        <Form.Group className="mb-3">
                            <Form.Label className="small fw-bold">Department Name</Form.Label>
                            <Form.Control required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Cardiology" />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label className="small fw-bold">Description</Form.Label>
                            <Form.Control as="textarea" rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Briefly describe the department" />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer className="border-0">
                        <Button variant="light" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button variant="primary" type="submit">Create Department</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default Departments;
