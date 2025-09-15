import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRouteOnly = ({ children }) => {
  const { token } = useAuth();

  if (token) {
    return <Navigate to="/home" />;
  }

  return children;
};

export default PublicRouteOnly;