import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Layout from './components/Layout';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ServicesPage from './pages/ServicesPage';
import IncubatorPage from './pages/IncubatorPage';
import NetworkPage from './pages/NetworkPage';
import TorPage from './pages/TorPage';
import CommunityPage from './pages/CommunityPage';
import AboutPage from './pages/AboutPage';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? <Layout>{children}</Layout> : <Navigate to="/" replace />;
}

function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/dashboard"  element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/services"   element={<ProtectedRoute><ServicesPage /></ProtectedRoute>} />
          <Route path="/incubator"  element={<ProtectedRoute><IncubatorPage /></ProtectedRoute>} />
          <Route path="/network"    element={<ProtectedRoute><NetworkPage /></ProtectedRoute>} />
          <Route path="/tor"        element={<ProtectedRoute><TorPage /></ProtectedRoute>} />
          <Route path="/community"  element={<ProtectedRoute><CommunityPage /></ProtectedRoute>} />
          <Route path="/about"      element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
