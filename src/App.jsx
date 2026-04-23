import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useParams, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import AmbientBackground from './components/AmbientBackground';
import SessionCreate from './views/SessionCreate';
import SessionSelect from './views/SessionSelect';
import SessionGenerating from './views/SessionGenerating';
import SessionResult from './views/SessionResult';
import MarketResearch from './views/MarketResearch';

const AppContent = () => {
  const location = useLocation();

  const getTitle = () => {
    if (location.pathname.startsWith('/session/')) {
      if (location.pathname.endsWith('/seleccionar')) return 'Selección de anuncio';
      if (location.pathname.endsWith('/generando')) return 'Generando';
      if (location.pathname.endsWith('/resultado')) return 'Resultado';
    }
    switch (location.pathname) {
      case '/': return 'Nuevo infoproducto';
      case '/investigacion': return 'Inteligencia de mercado';
      default: return 'ZENIX';
    }
  };

  return (
    <div className="flex bg-zenix-dark min-h-screen text-white overflow-hidden relative">
      <AmbientBackground />
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 overflow-y-auto min-h-screen">
        <Topbar title={getTitle()} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<SessionCreate />} />
            <Route path="/session/:id/seleccionar" element={<SessionSelect />} />
            <Route path="/session/:id/generando" element={<SessionGenerating />} />
            <Route path="/session/:id/resultado" element={<SessionResult />} />
            <Route path="/session/:id" element={<SessionRedirect />} />
            <Route path="/investigacion" element={<MarketResearch />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const SessionRedirect = () => {
  const { id } = useParams();
  return <Navigate to={`/session/${id}/seleccionar`} replace />;
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
