import React, { useState, useEffect } from 'react';
import api from '../services/api';
import UserStats from '../components/UserStats';
import { useAuth } from '../context/AuthContext';
import './ProfilePage.css';
import { useNavigate } from 'react-router-dom';

const EditStudentForm = () => {
    const { currentUser, fetchUserData, logout } = useAuth(); 
    const navigate = useNavigate(); 
    const [formData, setFormData] = useState({
        username: '', email: '', handles: '', password: ''
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (currentUser) {
            setFormData({
                username: currentUser.username,
                email: currentUser.email,
                handles: currentUser.handles,
                password: ''
            });
        }
    }, [currentUser]);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Salvando...');

        try {
            const emailChanged = currentUser.email !== formData.email;
            const passwordChanged = formData.password && formData.password.length > 0;

            await api.put('/students/me', formData);
            
            setMessage('Dados atualizados com sucesso!');

            if (emailChanged || passwordChanged) {
                alert('Suas credenciais foram alteradas. Por favor, faça o login novamente para continuar.');
                logout(); 
                navigate('/login'); 
            } else {
                await fetchUserData();
            }

        } catch (error) {
            setMessage('Erro ao atualizar. Verifique se o email ou username já existem.');
        }
    };
    
    return (
        <div className="card">
            <h3>Alterar Dados Pessoais</h3>
            <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                    <label className="form-label">Username:</label>
                    <input type="text" name="username" value={formData.username} onChange={handleChange} className="form-input"/>
                </div>
                <div className="form-group">
                    <label className="form-label">Email:</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input"/>
                </div>
                <div className="form-group">
                    <label className="form-label">Handle do Codeforces:</label>
                    <input type="text" name="handles" value={formData.handles} onChange={handleChange} className="form-input"/>
                </div>
                <div className="form-group">
                    <label className="form-label">Nova Senha (deixe em branco para não alterar):</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-input"/>
                </div>
                <button type="submit" className="btn btn-primary">Salvar Dados</button>
                {message && <p className="form-message">{message}</p>}
            </form>
        </div>
    );
};

const ProfilePage = () => {
    const [profile, setProfile] = useState({
        currentPeriod: 0,
        learningGoal: '',
        learningStyle: '',
        timeCommitment: ''
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/students/me/profile');
                if (response.data) {
                    setProfile(response.data);
                }
            } catch (error) {
                console.error("Erro ao buscar perfil:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Salvando...');
        try {
            await api.put('/students/me/profile', profile);
            setMessage('Perfil salvo com sucesso!');
        } catch (error) {
            setMessage('Erro ao salvar. Tente novamente.');
        }
    };

    if (loading) return <p>Carregando perfil...</p>;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Meu Perfil e Desempenho</h1>
            </div>
            <div className="profile-grid">
                <EditStudentForm />
                <div className="profile-form-container card">
                    <h3>Editar Informações e Metas</h3>
                    <p>Estas informações nos ajudam a personalizar nos seus planos de estudos!</p>
                    <form onSubmit={handleSubmit} className="profile-form">
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Período na faculdade:</label>
                        <input type="number" name="currentPeriod" value={profile.currentPeriod || ''} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Principal objetivo:</label>
                        <input type="text" name="learningGoal" value={profile.learningGoal || ''} onChange={handleChange} placeholder="Ex: Me preparar para o ICPC" required style={{ width: '100%', padding: '8px' }}/>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Estilo de aprendizado preferido:</label>
                        <select name="learningStyle" value={profile.learningStyle || ''} onChange={handleChange} required style={{ width: '100%', padding: '8px' }}>
                            <option value="">Selecione...</option>
                            <option value="Teórico">Teórico (gosto de entender a fundo)</option>
                            <option value="Prático">Prático (prefiro ir direto para os problemas)</option>
                            <option value="Visual">Visual (aprendo melhor com vídeos e diagramas)</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label>Tempo disponível semanalmente:</label>
                         <select name="timeCommitment" value={profile.timeCommitment || ''} onChange={handleChange} required style={{ width: '100%', padding: '8px' }}>
                            <option value="">Selecione...</option>
                            <option value="Até 5 horas">Até 5 horas</option>
                            <option value="Entre 5 e 10 horas">Entre 5 e 10 horas</option>
                            <option value="Mais de 10 horas">Mais de 10 horas</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary">Salvar</button>
                        {message && <p className="form-message">{message}</p>}
                    </form>
                </div>
                <div className="profile-stats-container card">
                     <h3>Meu Desempenho</h3>
                    <UserStats />
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;