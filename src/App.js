import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRouteOnly from './components/PublicRouteOnly'; 
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PublicHomePage from './pages/PublicHomePage';
import UserHomePage from './pages/UserHomePage';
import DashboardPage from './components/UserStats';
import RecommendationsPage from './pages/RecommendationsPage';
import StudyPlanPage from './pages/StudyPlanPage';
import ProfilePage from './pages/ProfilePage';

function AppContent() {
  const { token } = useAuth();
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<PublicHomePage />} />
            <Route path="/login" element={
              <PublicRouteOnly>
                <LoginPage />
              </PublicRouteOnly>
            } />
            <Route path="/register" element={
              <PublicRouteOnly>
                <RegisterPage />
              </PublicRouteOnly>
            } />
            <Route path="/home" element={
              <ProtectedRoute>
                <UserHomePage />
              </ProtectedRoute>
            } />
            <Route path="/recommendations" element={
              <ProtectedRoute>
                <RecommendationsPage />
              </ProtectedRoute>
            } />
            <Route path="/study-plan" element={
              <ProtectedRoute>
                <StudyPlanPage />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;