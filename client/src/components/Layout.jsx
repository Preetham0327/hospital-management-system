import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user } = useAuth();

    return (
        <div className="d-flex">
            <Sidebar />
            <div className="main-content flex-grow-1">
                <nav className="navbar glass-card mb-4 px-4 py-2 d-flex justify-content-between align-items-center">
                    <span className="fw-medium text-muted">Hospital Database Management System</span>
                    <div className="d-flex align-items-center">
                        <i className="bi bi-person-circle fs-4 me-2 text-primary"></i>
                        <span className="fw-semibold">{user?.name}</span>
                    </div>
                </nav>
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
