import React, { useState, useEffect } from 'react';
import api from '../services/api';

function UserStats() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [syncMessage, setSyncMessage] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/students/me/statistics');
                setStats(response.data);
            } catch (error) {
                console.error("Erro ao buscar estatísticas:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const handleSync = async () => {
        setSyncMessage('Sincronizando... Isso pode levar um momento.');
        try {
            const response = await api.post('/students/me/sync-codeforces');
            setSyncMessage(response.data);
            const statsResponse = await api.get('/students/me/statistics');
            setStats(statsResponse.data);
        } catch (error) {
            setSyncMessage('Erro ao sincronizar. Verifique se seu handle do Codeforces está correto.');
            console.error("Erro na sincronização:", error);
        }
    };

    if (loading) return <p>Carregando estatísticas...</p>;

    return (
        <>
            <button onClick={handleSync} className="btn btn-secondary">Sincronizar com Codeforces</button>
            {syncMessage && <p>{syncMessage}</p>}
            
            {stats && stats.totalSubmissions > 0 ? (
                <div style={{ marginTop: '2rem' }}>
                    <h3>Estatísticas</h3>
                    <p><strong>Total de Submissões:</strong> {stats.totalSubmissions}</p>
                    <p><strong>Problemas Resolvidos (AC):</strong> {stats.solvedProblems}</p>
                    <p><strong>Linguagem Mais Usada:</strong> {stats.mostUsedLanguage}</p>
                    <h4>Vereditos:</h4>
                    <ul>
                        {Object.entries(stats.verdicts).map(([verdict, count]) => (
                            <li key={verdict}>{verdict}: {count}</li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p style={{ marginTop: '2rem' }}>Você ainda não tem submissões ou precisa sincronizar sua conta.</p>
            )}
        </>
    );
};

export default UserStats;