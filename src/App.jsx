import { useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';

function AppShell() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [selectedService, setSelectedService] = useState('Modular Kitchen');

  useLenis(reduced);

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] text-[#2B1D16]">
      <Preloader />
      <ScrollProgress />
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <HomePage
                selectedService={selectedService}
                onSelectService={setSelectedService}
              />
            }
          />
          <Route
            path="/services/:slug"
            element={<ServiceDetailPage onSelectService={setSelectedService} />}
          />
          <Route
            path="*"
            element={
              <HomePage
                selectedService={selectedService}
                onSelectService={setSelectedService}
              />
            }
          />
        </Routes>
      </AnimatePresence>

      <Footer />
      <FloatingActions />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            color: '#2B1D16',
            border: '1px solid #E8DCCB',
            borderRadius: '14px',
            fontSize: '13px',
            boxShadow: '0 14px 36px rgba(122, 75, 42, 0.14)',
          },
          iconTheme: {
            primary: '#B8532B',
            secondary: '#FAF6F0',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
