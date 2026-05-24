import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout, user } = useAuth();

    const [darkMode, setDarkMode] = React.useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.body.classList.toggle('dark-mode');
    };

    return (
        <div className="sidebar">
            <div className="text-center mb-4">
                <h4 className="fw-bold text-primary">
                    <i className="bi bi-hospital me-2"></i>HMS Pro
                </h4>
                <small className="text-muted">{user?.role} Portal</small>
            </div>
            <hr />
            <nav>
                <NavLink to="/" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`} end>
                    <i className="bi bi-speedometer2"></i> Dashboard
                </NavLink>
                <NavLink to="/patients" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                    <i className="bi bi-people"></i> Patients
                </NavLink>
                <NavLink to="/doctors" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                    <i className="bi bi-person-badge"></i> Doctors
                </NavLink>
                <NavLink to="/appointments" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                    <i className="bi bi-calendar-check"></i> Appointments
                </NavLink>
                <NavLink to="/departments" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                    <i className="bi bi-building"></i> Departments
                </NavLink>
            </nav>

            <div style={{ position: 'absolute', bottom: '20px', width: '220px' }}>
                {/* <button onClick={toggleDarkMode} className="btn btn-outline-secondary w-100 mb-2 border-0">
                    <i className={`bi bi-${darkMode ? 'sun' : 'moon-stars'} me-2`}></i> {darkMode ? 'Light' : 'Dark'} Mode
                </button> */}
                <hr />
                <button onClick={logout} className="btn btn-outline-danger w-100">
                    <i className="bi bi-box-arrow-left me-2"></i> Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
