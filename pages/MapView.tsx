
import React, { useState } from 'react';
import { Page } from '../types';

interface MapViewProps {
  navigate: (page: Page) => void;
}

const MapView: React.FC<MapViewProps> = ({ navigate }) => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="relative h-screen flex flex-col bg-background-dark overflow-hidden">
      {/* Background Map Simulation */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1280" 
          className="w-full h-full object-cover opacity-60 grayscale-[50%] contrast-[120%]"
        />
        {/* Mock Map Elements */}
        <div className="absolute top-[30%] left-[40%] w-24 h-24 bg-red-500/20 rounded-full animate-pulse border border-red-500/30"></div>
        <div className="absolute top-[35%] left-[48%] flex flex-col items-center">
           <div className="bg-red-500 w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-xl">
              <span className="material-symbols-outlined text-white text-[20px]">warning</span>
           </div>
           <span className="mt-1 px-2 py-0.5 bg-black/80 backdrop-blur rounded text-[8px] font-bold text-white">LONE BULL</span>
        </div>
        
        <div className="absolute top-[60%] right-[20%] w-32 h-32 bg-orange-500/10 rounded-full border border-orange-500/20"></div>
        <div className="absolute top-[65%] right-[28%] flex flex-col items-center">
           <div className="bg-orange-500 w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-xl">
              <span className="material-symbols-outlined text-white text-[20px]">groups</span>
           </div>
           <span className="mt-1 px-2 py-0.5 bg-black/80 backdrop-blur rounded text-[8px] font-bold text-white">HERD</span>
        </div>

        {/* User Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
           <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-lg animate-bounce"></div>
           </div>
        </div>
      </div>

      {/* Overlays */}
      <div className="relative z-10 pointer-events-none flex flex-col h-full">
        {/* Top Controls */}
        <header className="p-4 pt-12 pb-2 pointer-events-auto bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-surface-dark/90 backdrop-blur border border-white/10 rounded-xl flex items-center h-12 shadow-2xl">
              <button className="px-3 text-gray-400" onClick={() => navigate('DASHBOARD')}>
                <span className="material-symbols-outlined">menu</span>
              </button>
              <input 
                placeholder="Search zones..." 
                className="bg-transparent border-none text-white text-sm w-full focus:ring-0"
              />
              <span className="material-symbols-outlined text-gray-400 pr-3">search</span>
            </div>
            <button className="h-12 w-12 rounded-xl bg-surface-dark/90 backdrop-blur border border-white/10 text-primary flex items-center justify-center shadow-xl">
              <span className="material-symbols-outlined">notifications_active</span>
            </button>
          </div>

          <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
            {['All', 'Danger', 'Sightings', 'My Assets'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`h-8 px-4 rounded-full text-[10px] font-bold border transition-all ${filter === f ? 'bg-primary border-primary text-black shadow-lg shadow-primary/20' : 'bg-surface-dark/80 backdrop-blur border-white/10 text-white'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <div className="flex-1"></div>

        {/* Right Buttons */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 pointer-events-auto">
          <div className="flex flex-col rounded-xl bg-surface-dark/90 backdrop-blur border border-white/10 overflow-hidden shadow-2xl">
             <button className="p-3 text-white border-b border-white/5 hover:bg-white/5 active:scale-90 transition-all">
                <span className="material-symbols-outlined">add</span>
             </button>
             <button className="p-3 text-white hover:bg-white/5 active:scale-90 transition-all">
                <span className="material-symbols-outlined">remove</span>
             </button>
          </div>
          <button className="h-12 w-12 rounded-xl bg-surface-dark/90 backdrop-blur border border-white/10 text-primary flex items-center justify-center shadow-2xl active:scale-90 transition-all">
            <span className="material-symbols-outlined">my_location</span>
          </button>
        </div>

        {/* Bottom Panel (Partial Sheet) */}
        <div className="pointer-events-auto px-4 pb-24">
           {/* Alert Banner */}
           <div className="bg-red-600/90 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-red-400/30 mb-4 animate-bounce">
              <span className="material-symbols-outlined">warning</span>
              <div className="flex-1">
                 <p className="text-[10px] font-bold uppercase opacity-80">Immediate Warning</p>
                 <p className="text-xs font-medium">Lone Bull spotted 500m North moving towards village.</p>
              </div>
           </div>

           <div className="bg-background-dark rounded-3xl p-6 shadow-2xl border border-white/5">
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4"></div>
              <div className="flex items-center justify-between mb-4">
                 <div>
                    <h2 className="text-lg font-bold">Nearby Activity</h2>
                    <p className="text-xs text-gray-500">3 reports in last 2 hours</p>
                 </div>
                 <button 
                  onClick={() => navigate('REPORT_SIGHTING')}
                  className="bg-primary text-black px-4 py-2 rounded-xl text-xs font-bold shadow-lg active:scale-95 transition-all"
                 >
                    + Report
                 </button>
              </div>
              <div className="flex flex-col gap-3">
                 <ActivityItem icon="warning" color="red-500" title="Lone Bull" time="12m ago" dist="0.5 km" />
                 <ActivityItem icon="groups" color="orange-500" title="Elephant Herd" time="45m ago" dist="2.1 km" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const ActivityItem: React.FC<{ icon: string, color: string, title: string, time: string, dist: string }> = ({ icon, color, title, time, dist }) => (
  <div className="flex items-center p-3 rounded-xl bg-surface-dark border border-white/5 hover:border-primary/50 transition-all cursor-pointer">
     <div className={`w-8 h-8 rounded-full bg-${color}/20 text-${color} flex items-center justify-center`}>
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
     </div>
     <div className="ml-3 flex-1">
        <div className="flex justify-between">
           <h3 className="text-xs font-bold text-white">{title}</h3>
           <span className="text-[10px] text-gray-500">{time}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-0.5">{dist} away • Warning Sent</p>
     </div>
     <span className="material-symbols-outlined text-gray-600 text-[18px]">chevron_right</span>
  </div>
);

export default MapView;
