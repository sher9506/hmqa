
import React, { useState, useEffect } from 'react';
import { ViewType } from './types';
import Sidebar from './components/Sidebar';
import CaseSolver from './components/CaseSolver';
import CaseValidator from './components/CaseValidator';
import CaseCollections from './components/CaseCollections';
import CaseCreator from './components/CaseCreator';
import Dashboard from './components/Dashboard';
import ChatView from './components/ChatView';
import SearchView from './components/SearchView';
import AdminView from './components/AdminView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000); 
    return () => clearTimeout(timer);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case ViewType.DASHBOARD:
        return <Dashboard onViewChange={setCurrentView} />;
      case ViewType.SOLVER:
        return <CaseSolver />;
      case ViewType.VALIDATOR:
        return <CaseValidator />;
      case ViewType.CHAT:
        return <ChatView />;
      case ViewType.SEARCH:
        return <SearchView />;
      case ViewType.COLLECTIONS:
        return <CaseCollections />;
      case ViewType.CREATOR:
        return <CaseCreator onCreated={() => setCurrentView(ViewType.COLLECTIONS)} />;
      case ViewType.ADMIN:
        return <AdminView />;
      default:
        return <Dashboard onViewChange={setCurrentView} />;
    }
  };

  return (
    <>
      {showSplash && (
        <div className="splash-overlay select-none">
          <div className="flex flex-col items-center gap-10">
            {/* Main Emblem with Rotation Animation */}
            <div className="emblem-main relative">
              <div className="absolute inset-0 bg-amber-500/20 blur-[80px] rounded-full scale-150 animate-pulse"></div>
              <div className="w-64 h-64 md:w-72 md:h-72 flex items-center justify-center relative z-10 transition-transform duration-1000">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Emblem_of_Uzbekistan.svg/1024px-Emblem_of_Uzbekistan.svg.png" 
                  alt="O'zbekiston Davlat Gerbi" 
                  className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(245,158,11,0.4)]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<i class="fa-solid fa-shield-halved text-9xl text-amber-500"></i>';
                  }}
                />
              </div>
            </div>
            
            {/* Text Reveal Animation */}
            <div className="text-center space-y-4 z-10">
              <h1 className="academy-title text-2xl md:text-4xl font-black uppercase tracking-[0.15em] leading-tight max-w-4xl px-6 text-center text-white drop-shadow-lg">
                O'zbekiston Respublikasi <br/> 
                <span className="text-amber-400">Huquqni Muhofaza Qilish Akademiyasi</span>
              </h1>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full"></div>
              <p className="text-slate-300 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase opacity-90">
                Sun'iy Intellekt Tahlil Tizimi
              </p>
            </div>
          </div>
          
          <div className="absolute bottom-16 flex flex-col items-center gap-4">
             <div className="flex gap-2">
               <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDuration: '0.8s' }}></div>
               <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDuration: '0.8s', animationDelay: '0.1s' }}></div>
               <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDuration: '0.8s', animationDelay: '0.2s' }}></div>
             </div>
             <span className="text-[10px] text-amber-500/80 font-bold uppercase tracking-[0.3em] animate-pulse">Yuklanmoqda</span>
          </div>
        </div>
      )}
      <div className="flex h-screen bg-[#0a192f] overflow-hidden text-slate-200 font-inter">
        <Sidebar currentView={currentView} onNavigate={setCurrentView} />
        <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1e293b] via-[#0a192f] to-[#020617]">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
          <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
            {renderView()}
          </div>
        </main>
      </div>
    </>
  );
};

export default App;
