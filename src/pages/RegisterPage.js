import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthForm.css';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [handles, setHandles] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const success = await register({ email, username, password, handles });
        if (success) {
            alert('Registro bem-sucedido! Por favor, faça o login.');
            navigate('/login');
        } else {
            setError('Falha no registro. Verifique se o email ou username já estão em uso.');
        }
    };

    return (
        <div className="auth-container">
            <div className="card auth-card">
                <h2>Cadastre-se</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email:</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-input"/>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Username:</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="form-input"/>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Senha:</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="form-input"/>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Handle do Codeforces:</label>
                        <input type="text" value={handles} onChange={(e) => setHandles(e.target.value)} required className="form-input"/>
                    </div>
                    
                    <button type="submit" className="btn btn-primary auth-button">Registrar</button>
                    
                    {error && <p className="error-message">{error}</p>}

                </form>
                <div className="auth-switch-link">
                    <p>Já tem uma conta? <Link to="/login">Faça o login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;