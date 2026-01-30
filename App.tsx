import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Features } from './pages/Features';
import { ForMRs } from './pages/ForMRs';
import { ForPharmacies } from './pages/ForPharmacies';
import { ForDistributors } from './pages/ForDistributors';
import { Contact } from './pages/Contact';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Orders } from './pages/Orders';
import { Performance } from './pages/Performance';
import { AuthModal } from './components/AuthModal';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
    const { isAuthModalOpen, closeAuth, authMode } = useAuth();
    
    return (
        <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-white selection:bg-teal-100 selection:text-teal-900">
            <ScrollToTop />
            <Navbar />
            
            <main className="flex-grow">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                <Route path="/for-mrs" element={<ForMRs />} />
                <Route path="/for-pharmacies" element={<ForPharmacies />} />
                <Route path="/for-distributors" element={<ForDistributors />} />
                <Route path="/contact" element={<Contact />} />
                
                {/* Dashboard Routes */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/orders" element={<Orders />} />
                <Route path="/dashboard/performance" element={<Performance />} />
                
                {/* Admin Route */}
                <Route path="/admin" element={<AdminDashboard />} />

                {/* Catch all - Redirect to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            </main>
            
            <Footer />
            
            <AuthModal 
                isOpen={isAuthModalOpen} 
                onClose={closeAuth} 
                initialMode={authMode}
            />
        </div>
    );
}

const App: React.FC = () => {
  return (
    <Router>
        <AuthProvider>
          <NotificationProvider>
            <AppContent />
          </NotificationProvider>
        </AuthProvider>
    </Router>
  );
};

export default App;