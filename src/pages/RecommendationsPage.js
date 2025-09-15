import React, { useState } from 'react';
import api from '../services/api';
import './RecommendationsPage.css';

const RecommendationsPage = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchRecommendations = async () => {
        setLoading(true);
        setRecommendations([]);
        try {
            const response = await api.get('/problems/recommendations');
            setRecommendations(response.data);
        } catch (error) {
            console.error("Erro ao buscar recomendações:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Recomendações de Problemas</h1>
                <p>Gere uma lista de problemas com base no seu histórico de submissões.</p>
                <button onClick={fetchRecommendations} disabled={loading} className="btn btn-primary">
                    {loading ? 'Gerando...' : 'Gerar Novas Recomendações'}
                </button>
            </div>

            {loading && <p className="loading-text">Analisando seu perfil e buscando os melhores problemas...</p>}

            <div className="recommendations-grid">
                {recommendations.map((problem, index) => (
                    <div key={index} className="problem-card card">
                        <h4>{problem.title}</h4>
                        <p className="problem-source">Fonte: {problem.source} | Rating: {problem.rating || 'N/A'}</p>
                        <div className="tags-container">
                            {problem.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                        </div>
                        <a href={problem.problemUrl} target="_blank" rel="noopener noreferrer" className="problem-link">
                            Ver Problema
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendationsPage;