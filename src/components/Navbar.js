import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { token, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">Think&Code - PPC | UFU-MC</Link>
            <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? '✕' : '☰'}
            </div>
            <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>
                {token ? (
                    <>
                        <li className="nav-item"><Link to="/home" className="nav-links" onClick={() => setMenuOpen(false)}>Painel</Link></li>
                        <li className="nav-item"><Link to="/recommendations" className="nav-links" onClick={() => setMenuOpen(false)}>Recomendações</Link></li>
                        <li className="nav-item"><Link to="/study-plan" className="nav-links" onClick={() => setMenuOpen(false)}>Plano de Estudos</Link></li>
                        <li className="nav-item"><Link to="/profile" className="nav-links" onClick={() => setMenuOpen(false)}>Meu Perfil</Link></li>
                        <li className="nav-item"><button className="btn btn-danger" onClick={handleLogout}>Sair</button></li>
                    </>
                ) : (
                    <>
                        <li className="nav-item"><Link to="/login" className="nav-links" onClick={() => setMenuOpen(false)}>Login</Link></li>
                        <li className="nav-item"><Link to="/register" className="nav-links-mobile" onClick={() => setMenuOpen(false)}>Cadastre-se</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;