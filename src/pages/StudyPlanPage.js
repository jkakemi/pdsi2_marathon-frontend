import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import api from '../services/api';
import './StudyPlanPage.css';

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
    </svg>
);

const StudyPlanPage = () => {
    const [savedPlans, setSavedPlans] = useState([]);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [planToDelete, setPlanToDelete] = useState(null);

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const response = await api.get('/study-plans');
                setSavedPlans(response.data);
                if (response.data.length > 0) {
                    setSelectedPlan(response.data[0]);
                }
            } catch (error) {
                console.error("Erro ao buscar planos salvos:", error);
            } finally {
                setFetching(false);
            }
        };
        fetchPlans();
    }, []);

    const generatePlan = async () => {
        setLoading(true);
        setSelectedPlan(null);
        try {
            const response = await api.post('/study-plans/generate');
            const newPlan = response.data;
            setSelectedPlan(newPlan);
            setSavedPlans([newPlan, ...savedPlans]);
        } catch (error) {
            console.error("Erro ao gerar plano de estudos:", error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleDeleteClick = (plan) => {
        setPlanToDelete(plan);
    };

    const handleConfirmDelete = async () => {
        if (!planToDelete) return;
        try {
            await api.delete(`/study-plans/${planToDelete.id}`);
            const newPlansList = savedPlans.filter(p => p.id !== planToDelete.id);
            setSavedPlans(newPlansList);
            
            if (selectedPlan && selectedPlan.id === planToDelete.id) {
                setSelectedPlan(newPlansList.length > 0 ? newPlansList[0] : null);
            }
        } catch (error) {
            console.error("Erro ao excluir o plano:", error);
            alert("Não foi possível excluir o plano.");
        } finally {
            setPlanToDelete(null);
        }
    };

    const handleCancelDelete = () => {
        setPlanToDelete(null);
    };


    if (fetching) return <p>Carregando planos de estudo...</p>;

    return (
        <>
            {planToDelete && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '5px', textAlign: 'center' }}>
                        <h3>Confirmar Exclusão</h3>
                        <p>Você tem certeza que deseja excluir o plano "{planToDelete.title}"?</p>
                        <div style={{ marginTop: '1.5rem' }}>
                            <button onClick={handleCancelDelete} className="btn btn-secondary" style={{ marginRight: '1rem' }}>Cancelar</button>
                            <button onClick={handleConfirmDelete} className="btn btn-danger">Confirmar</button>
                        </div>
                    </div>
                </div>
            )}
        
            <div className="page-container study-plan-page">
                <div className="study-plan-sidebar card">
                    <h2>Meus Planos</h2>
                    <button onClick={generatePlan} disabled={loading} className="btn btn-primary">
                        {loading ? 'Gerando...' : 'Gerar Novo Plano'}
                    </button>
                    <div className="plans-list">
                        {savedPlans.length > 0 ? savedPlans.map(plan => (
                            <div key={plan.id} className={`plan-item ${selectedPlan?.id === plan.id ? 'active' : ''}`}>
                                <div className="plan-item-text" onClick={() => setSelectedPlan(plan)}>
                                    <strong>{plan.title}</strong>
                                    <small>Criado em: {new Date(plan.createdAt).toLocaleDateString()}</small>
                                </div>

                                <button onClick={() => handleDeleteClick(plan)} className="delete-btn" title="Excluir plano">
                                    <TrashIcon />
                                </button>
                            </div>
                        )) : <p>Nenhum plano salvo.</p>}
                    </div>
                </div>

                <div className="study-plan-content card">
                    {selectedPlan ? (
                        <div className="markdown-content">
                            <h3>{selectedPlan.title}</h3>
                            <ReactMarkdown>{selectedPlan.content}</ReactMarkdown>
                        </div>
                    ) : (
                        <p>Selecione um plano ou gere um novo.</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default StudyPlanPage;