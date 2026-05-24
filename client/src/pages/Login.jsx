import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await login(email, password);
        if (result.success) {
            toast.success('Login Successful');
            navigate('/');
        } else {
            toast.error(result.message);
        }
        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="glass-card auth-card fade-in">
                <div className="text-center mb-4">
                    <div className="bg-primary d-inline-block p-3 rounded-circle mb-3">
                        <i className="bi bi-hospital text-white fs-2"></i>
                    </div>
                    <h3 className="fw-bold">HMS Login</h3>
                    <p className="text-muted">Enter credentials to access portal</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Email Address</label>
                        <div className="input-group">
                            <span className="input-group-text bg-transparent border-end-0">
                                <i className="bi bi-envelope text-primary"></i>
                            </span>
                            <input
                                type="email"
                                className="form-control border-start-0"
                                placeholder="name@hospital.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-transparent border-end-0">
                                <i className="bi bi-lock text-primary"></i>
                            </span>
                            <input
                                type="password"
                                className="form-control border-start-0"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary w-100 py-2 fw-bold"
                        disabled={loading}
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <small className="text-muted">© 2026 Hospital Management System</small>
                </div>
            </div>
        </div>
    );
};

export default Login;
