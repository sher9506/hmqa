
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const menuItems = [
    { id: ViewType.DASHBOARD, icon: 'fa-landmark', label: 'Bosh Sahifa' },
    { id: ViewType.SOLVER, icon: 'fa-scale-balanced', label: 'Huquqiy Tahlil' },
    { id: ViewType.VALIDATOR, icon: 'fa-gavel', label: 'Javob Nazorati' },
    { id: ViewType.CHAT, icon: 'fa-user-shield', label: 'Prokuror AI' },
    { id: ViewType.SEARCH, icon: 'fa-globe', label: 'Global Qidiruv' },
    { id: ViewType.CREATOR, icon: 'fa-file-signature', label: 'Ish Yaratish' },
    { id: ViewType.COLLECTIONS, icon: 'fa-briefcase', label: 'Ishlar Bazasi' },
  ];

  return (
    <aside className="w-20 md:w-64 border-r border-[#1e3a8a]/30 flex flex-col glass z-40 select-none bg-[#0f2346]/90 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-4 border-b border-[#1e3a8a]/30">
        <div className="w-12 h-12 flex items-center justify-center shrink-0">
          <img 
             src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Emblem_of_Uzbekistan.svg/1024px-Emblem_of_Uzbekistan.svg.png" 
             className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
             alt="Logo"
          />
        </div>
        <div className="hidden md:block overflow-hidden">
          <span className="block font-black text-[10px] leading-tight text-white uppercase tracking-tight">Huquqni Muhofaza <br/> Qilish Akademiyasi</span>
          <span className="block text-[8px] text-amber-500 font-bold uppercase tracking-widest mt-1">AI Tizimi</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 py-6 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
              currentView === item.id 
                ? 'bg-[#1e40af] text-white shadow-lg shadow-blue-900/40 border border-blue-400/20' 
                : 'text-slate-400 hover:bg-[#1e3a8a]/20 hover:text-white'
            }`}
          >
            {currentView === item.id && <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-[#1e40af] opacity-100 -z-10"></div>}
            <i className={`fa-solid ${item.icon} w-6 text-center text-lg transition-colors ${currentView === item.id ? 'text-amber-400' : 'group-hover:text-amber-400'}`}></i>
            <span className="hidden md:block font-bold text-xs uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-[#1e3a8a]/30 space-y-3">
        <button
          onClick={() => onNavigate(ViewType.ADMIN)}
          className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
            currentView === ViewType.ADMIN ? 'bg-amber-600/20 text-amber-500 border border-amber-500/30' : 'text-slate-500 hover:text-amber-500 hover:bg-amber-500/5'
          }`}
        >
          <i className="fa-solid fa-chart-pie w-6 text-center text-lg"></i>
          <span className="hidden md:block font-bold text-xs uppercase tracking-tighter">Monitoring</span>
        </button>
        
        <div className="hidden md:block p-4 rounded-xl bg-[#0a192f] border border-[#1e3a8a]/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors"></div>
          <div className="flex items-center gap-2 relative z-10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
            <span className="text-[10px] font-bold text-slate-300 tracking-wider">TIZIM AKTIV</span>
          </div>
          <p className="text-[9px] text-slate-500 mt-1 font-mono relative z-10">v2.4.0 (Stable)</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
