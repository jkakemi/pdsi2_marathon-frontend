import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('authToken'));
    const [currentUser, setCurrentUser] = useState(null);

    const fetchUserData = async () => {
        try {
            const response = await api.get('/students/me');
            setCurrentUser(response.data);
        } catch (error) {
            console.error("Falha ao buscar dados do usuário", error);
            logout();
        }
    };

    useEffect(() => {
        if (token) {
            fetchUserData();
        }
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            localStorage.setItem('authToken', response.data.token);
            setToken(response.data.token);
            return true;
        } catch (error) {
            console.error("Falha no login:", error);
            return false;
        }
    };
  
    const register = async (userData) => {
        try {
            await api.post('/students', userData);
            return true;
        } catch(error) {
            console.error("Falha no registro:", error);
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        setToken(null);
        setCurrentUser(null);
    };

    const value = { token, currentUser, login, register, logout, fetchUserData };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};