import React from 'react';
import { Link } from 'react-router-dom';
import './UserHomePage.css';
import { useAuth } from '../context/AuthContext';

const UserHomePage = () => {
    const { currentUser } = useAuth();
    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Olá, {currentUser ? currentUser.username : '...'}!</h1>
                <p>Seja bem-vindo(a) de volta. Preparado(a) para treinar?</p>
            </div>

            <div className="home-grid">
                <Link to="/profile" className="home-card card">
                    <h3>Meu Perfil e Desempenho</h3>
                    <p>Veja suas estatísticas, sincronize submissões e edite suas informações e metas.</p>
                </Link>
                <Link to="/recommendations" className="home-card card">
                    <h3>Recomendações</h3>
                    <p>Receba uma lista de problemas com base no seu histórico de submissões do Codeforces.</p>
                </Link>
                <Link to="/study-plan" className="home-card card">
                    <h3>Plano de Estudos</h3>
                    <p>Gere e gerencie seus planos de estudo personalizados de acordo com suas metas.</p>
                </Link>
            </div>
        </div>
    );
};

export default UserHomePage;