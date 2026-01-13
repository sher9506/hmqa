
import React, { useState, useEffect } from 'react';
import { ViewType, NewsItem } from '../types';
import { geminiService } from '../services/geminiService';

interface DashboardProps {
  onViewChange: (view: ViewType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewChange }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loadingNews, setLoadingNews] = useState(false);

  // 3 Soatlik (3 hours) interval: 3 * 60 * 60 * 1000 ms
  const UPDATE_INTERVAL = 3 * 60 * 60 * 1000;

  useEffect(() => {
    const fetchNews = async () => {
      setLoadingNews(true);
      try {
        const storedNews = localStorage.getItem('ziyo_academy_news');
        const lastFetch = localStorage.getItem('ziyo_news_last_fetch');
        const now = Date.now();

        if (storedNews && lastFetch && (now - parseInt(lastFetch) < UPDATE_INTERVAL)) {
          setNews(JSON.parse(storedNews));
        } else {
          // Vaqt o'tgan bo'lsa yoki ma'lumot yo'q bo'lsa, yangisini yuklaymiz
          const newItems = await geminiService.getAcademyNews();
          setNews(newItems);
          localStorage.setItem('ziyo_academy_news', JSON.stringify(newItems));
          localStorage.setItem('ziyo_news_last_fetch', now.toString());
        }
      } catch (error) {
        console.error("Yangiliklarni yuklashda xatolik:", error);
      } finally {
        setLoadingNews(false);
      }
    };

    fetchNews();

    // Har 1 minutda tekshirib turish (agar oyna ochiq tursa va 3 soat o'tib ketsa)
    const interval = setInterval(() => {
       const lastFetch = localStorage.getItem('ziyo_news_last_fetch');
       if (lastFetch && (Date.now() - parseInt(lastFetch) > UPDATE_INTERVAL)) {
         fetchNews();
       }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const actions = [
    { 
      id: ViewType.SOLVER, 
      title: 'Kazus Tahlili', 
      desc: 'Huquqiy masalalarni mantiqiy va qonuniy tahlil qilish yordamchisi.',
      icon: 'fa-scale-balanced',
      color: 'from-blue-600 to-blue-800'
    },
    { 
      id: ViewType.VALIDATOR, 
      title: 'Javob Nazorati', 
      desc: 'O\'z yechimingizni qonun hujjatlariga muvofiqligini baholash.',
      icon: 'fa-gavel',
      color: 'from-emerald-600 to-teal-700'
    },
    { 
      id: ViewType.CHAT, 
      title: 'Prokuror AI', 
      desc: 'Yuridik masalalar bo\'yicha intellektual suhbatdosh.',
      icon: 'fa-user-shield',
      color: 'from-amber-600 to-orange-700'
    },
    { 
      id: ViewType.SEARCH, 
      title: 'Global Qidiruv', 
      desc: 'Xalqaro va mahalliy huquqiy bazalardan qidirish.',
      icon: 'fa-globe',
      color: 'from-indigo-600 to-violet-800'
    },
    { 
      id: ViewType.CREATOR, 
      title: 'Ish Yaratish', 
      desc: 'Tinglovchilar uchun maxsus imtihon va nazorat ishlarini tayyorlash.',
      icon: 'fa-file-signature',
      color: 'from-slate-600 to-slate-800'
    },
    { 
      id: ViewType.COLLECTIONS, 
      title: 'Ishlar Bazasi', 
      desc: 'Yuklangan topshiriqlarni kod orqali ochish va bajarish.',
      icon: 'fa-briefcase',
      color: 'from-violet-600 to-purple-900'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-6 md:py-10 space-y-8 md:space-y-12 animate-fadeIn select-none">
      {/* Hero Section */}
      <div className="relative p-8 md:p-12 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/5 hover:border-amber-500/20 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2346] via-[#1e3a8a] to-[#020617]"></div>
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center relative shrink-0 transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1">
            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full"></div>
            <img 
               src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Emblem_of_Uzbekistan.svg/1024px-Emblem_of_Uzbekistan.svg.png" 
               className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
               alt="Academy Emblem"
            />
          </div>
          
          <div className="text-center md:text-left space-y-6 flex-1">
            <div className="space-y-2">
              <h2 className="text-amber-500 font-bold uppercase tracking-widest text-xs md:text-sm">Yagona Intellektual Tizim</h2>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight uppercase tracking-wide font-serif">
                O'zbekiston Respublikasi <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
                  Huquqni Muhofaza Qilish Akademiyasi
                </span>
              </h1>
            </div>
            <p className="text-slate-300 text-sm md:text-lg max-w-2xl leading-relaxed font-light border-l-4 border-amber-500 pl-6">
              Prokuratura organlari xodimlari va akademiya tinglovchilari uchun mo'ljallangan zamonaviy tahliliy AI platformasi.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
               <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                    <i className="fa-solid fa-scale-balanced text-lg"></i>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Asosiy Tamoyil</p>
                    <p className="text-xs font-bold text-white uppercase">Qonun Ustuvorligi</p>
                  </div>
               </div>
               <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <i className="fa-solid fa-shield-halved text-lg"></i>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Kafolat</p>
                    <p className="text-xs font-bold text-white uppercase">Huquq Himoyasi</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academy News Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Akademiya Axborotnomasi</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Yangilanish: Har 3 soatda</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loadingNews ? (
             Array(3).fill(0).map((_, i) => (
               <div key={i} className="glass p-5 rounded-2xl animate-pulse space-y-3">
                 <div className="h-4 bg-slate-700 rounded w-1/3"></div>
                 <div className="h-6 bg-slate-700 rounded w-full"></div>
                 <div className="h-16 bg-slate-700 rounded w-full"></div>
               </div>
             ))
          ) : news.length > 0 ? (
             news.map((item, index) => (
               <div key={index} className="glass p-5 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-all hover:-translate-y-1 group relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
                   <i className="fa-solid fa-rss text-amber-500"></i>
                 </div>
                 <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${
                   item.category === 'Xalqaro' ? 'bg-blue-500/20 text-blue-400' :
                   item.category === 'Ilmiy' ? 'bg-purple-500/20 text-purple-400' :
                   'bg-emerald-500/20 text-emerald-400'
                 }`}>
                   {item.category}
                 </span>
                 <h4 className="mt-3 text-sm font-bold text-white line-clamp-2 leading-tight">{item.title}</h4>
                 <p className="mt-2 text-xs text-slate-400 line-clamp-3">{item.content}</p>
                 <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                   <span className="text-[9px] text-slate-500 font-mono">{new Date().toLocaleDateString()}</span>
                   <button className="text-[10px] text-amber-500 font-bold hover:underline">Batafsil</button>
                 </div>
               </div>
             ))
          ) : (
            <div className="col-span-3 text-center py-6 text-slate-500 text-sm">
              Ma'lumotlar yuklanmoqda...
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {actions.map((action, i) => (
          <div 
            key={i} 
            onClick={() => onViewChange(action.id)}
            className="glass p-8 rounded-3xl group cursor-pointer hover:bg-[#1e3a8a]/20 border border-white/5 hover:border-amber-500/30 transition-all duration-300 flex flex-col items-center text-center space-y-5 relative overflow-hidden hover:-translate-y-1 shadow-lg"
          >
            <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${action.color}`}></div>
            <div className="w-20 h-20 rounded-2xl bg-[#0f2346] flex items-center justify-center text-white text-4xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl border border-white/5">
              <i className={`fa-solid ${action.icon} bg-gradient-to-br ${action.color} bg-clip-text text-transparent`}></i>
            </div>
            <h3 className="text-xl font-bold text-white leading-tight uppercase tracking-wide group-hover:text-amber-400 transition-colors">{action.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium px-2">{action.desc}</p>
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
               <i className="fa-solid fa-arrow-right text-amber-500"></i>
            </div>
          </div>
        ))}
      </div>

      <div className="p-10 rounded-[2.5rem] border border-[#1e3a8a]/40 bg-gradient-to-r from-[#0f2346] to-[#1e3a8a]/20 relative overflow-hidden group">
         <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[80px] group-hover:bg-amber-500/10 transition-colors"></div>
         <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <div className="space-y-3 text-center md:text-left">
              <h4 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">Maxsus Topshiriqlar Portali</h4>
              <p className="text-slate-300 text-base font-medium max-w-xl">Imtihon va nazorat ishlari uchun maxsus kod orqali kirish. Natijalar avtomatik tarzda monitoring markaziga yuboriladi.</p>
            </div>
            <button 
              onClick={() => onViewChange(ViewType.COLLECTIONS)}
              className="px-10 py-5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-2xl shadow-xl shadow-amber-900/40 transition-all flex items-center gap-4 transform hover:scale-105"
            >
              <i className="fa-solid fa-lock-open text-xl"></i>
              <span className="uppercase tracking-wider">Topshiriqlarni Ochish</span>
            </button>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
