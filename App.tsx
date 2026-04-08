
import React, { useState, useEffect } from 'react';
import { Page, User, Incident } from './types';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportSighting from './pages/ReportSighting';
import ReportDamage from './pages/ReportDamage';
import MapView from './pages/MapView';
import SafetyGuidelines from './pages/SafetyGuidelines';
import History from './pages/History';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('LOGIN');
  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'LOGIN':
        return <Login onLogin={(u) => { setUser(u); navigate('DASHBOARD'); }} onNavigateRegister={() => navigate('REGISTER')} />;
      case 'REGISTER':
        return <Register onRegister={(u) => { setUser(u); navigate('DASHBOARD'); }} onNavigateLogin={() => navigate('LOGIN')} />;
      case 'DASHBOARD':
        return <Dashboard user={user} navigate={navigate} />;
      case 'REPORT_SIGHTING':
        return <ReportSighting navigate={navigate} isOnline={isOnline} />;
      case 'REPORT_DAMAGE':
        return <ReportDamage navigate={navigate} isOnline={isOnline} />;
      case 'MAP':
        return <MapView navigate={navigate} />;
      case 'SAFETY':
        return <SafetyGuidelines navigate={navigate} />;
      case 'HISTORY':
        return <History navigate={navigate} />;
      default:
        return <Dashboard user={user} navigate={navigate} />;
    }
  };

  const showNav = !['LOGIN', 'REGISTER'].includes(currentPage);

  return (
    <div className="flex flex-col min-h-screen bg-background-dark max-w-md mx-auto relative shadow-2xl overflow-hidden">
      {/* Offline Status Bar */}
      {!isOnline && (
        <div className="bg-orange-600 text-white text-[10px] font-bold py-1 px-4 flex items-center justify-center gap-2 sticky top-0 z-[100]">
          <span className="material-symbols-outlined text-[14px]">wifi_off</span>
          OFFLINE MODE: Reports will be saved locally
        </div>
      )}

      <main className="flex-1 pb-20 overflow-y-auto">
        {renderPage()}
      </main>

      {showNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-background-dark/95 backdrop-blur-lg border-t border-white/10 z-50">
          <div className="flex justify-around items-center h-20 pt-2 pb-6 px-2">
            <NavButton 
              active={currentPage === 'DASHBOARD'} 
              icon="home" 
              label="Home" 
              onClick={() => navigate('DASHBOARD')} 
            />
            <NavButton 
              active={currentPage === 'MAP'} 
              icon="map" 
              label="Map" 
              onClick={() => navigate('MAP')} 
            />
            
            {/* Center FAB Style Button */}
            <button 
              onClick={() => navigate('REPORT_SIGHTING')}
              className="flex flex-col items-center justify-center -mt-8"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-background-dark transition-all transform active:scale-95 ${currentPage === 'REPORT_SIGHTING' ? 'bg-primary text-black' : 'bg-primary/20 text-primary border-background-dark'}`}>
                <span className="material-symbols-outlined text-[28px] font-bold">add_alert</span>
              </div>
              <span className={`text-[10px] font-bold mt-1 ${currentPage === 'REPORT_SIGHTING' ? 'text-primary' : 'text-gray-400'}`}>Report</span>
            </button>

            <NavButton 
              active={currentPage === 'SAFETY'} 
              icon="shield" 
              label="Safety" 
              onClick={() => navigate('SAFETY')} 
            />
            <NavButton 
              active={currentPage === 'HISTORY'} 
              icon="history" 
              label="History" 
              onClick={() => navigate('HISTORY')} 
            />
          </div>
        </nav>
      )}
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  icon: string;
  label: string;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center w-16 gap-1 group"
  >
    <div className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${active ? 'bg-primary/20 text-primary' : 'text-gray-500 group-hover:text-white'}`}>
      <span className={`material-symbols-outlined ${active ? 'fill-1' : ''}`}>{icon}</span>
    </div>
    <span className={`text-[10px] font-bold transition-colors ${active ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>
      {label}
    </span>
  </button>
);

export default App;
