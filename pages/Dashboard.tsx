
import React from 'react';
import { User, Page } from '../types';

interface DashboardProps {
  user: User | null;
  navigate: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, navigate }) => {
  return (
    <div className="flex flex-col gap-6 px-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Area */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={user?.avatar} 
              className="h-12 w-12 rounded-full border-2 border-primary object-cover" 
              alt="Avatar"
            />
            <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-primary border-2 border-background-dark"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Current Location</span>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-primary text-[16px]">location_on</span>
              <h2 className="text-sm font-bold leading-tight">{user?.village || 'Habarana'}</h2>
            </div>
          </div>
        </div>
        <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-surface-dark text-white relative active:scale-95 transition-all">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
      </header>

      {/* Greeting & Status */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight mb-3">Good Evening, {user?.name.split(' ')[0]}</h1>
        <div className="flex items-center gap-3">
          <div className="inline-flex h-8 items-center gap-2 rounded-full bg-primary/20 px-3 pr-4 border border-primary/20">
            <span className="material-symbols-outlined text-primary text-[20px] fill-1">check_circle</span>
            <span className="text-sm font-bold text-primary">Current Status: Safe</span>
          </div>
          <span className="text-xs text-gray-500">Updated 2m ago</span>
        </div>
      </section>

      {/* Main CTA */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface-dark to-black border border-white/10 p-6 shadow-xl">
        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex items-start justify-between">
            <div className="max-w-[70%]">
              <h2 className="text-xl font-bold text-white mb-2">Report Incident</h2>
              <p className="text-sm text-gray-400 leading-relaxed">Spotted an elephant? Report it immediately to alert nearby villagers.</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-red-500/20 flex items-center justify-center animate-pulse">
              <span className="material-symbols-outlined text-red-500 text-[28px]">warning</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('REPORT_SIGHTING')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 px-4 font-bold text-background-dark shadow-lg shadow-primary/20 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined font-bold">add_a_photo</span>
            REPORT SIGHTING
          </button>
        </div>
        <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl"></div>
      </section>

      {/* Map Preview */}
      <section onClick={() => navigate('MAP')} className="cursor-pointer group">
        <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-surface-dark">
          <img 
            src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=400&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            alt="Map Preview"
          />
          <div className="absolute top-1/2 left-1/3 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_#13ec37]"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]"></div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="rounded-md bg-black/60 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">Live Map View</span>
            <button className="flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
              <span>Expand</span>
              <span className="material-symbols-outlined text-[14px]">open_in_full</span>
            </button>
          </div>
        </div>
      </section>

      {/* Recent Alerts Feed */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Recent Alerts</h3>
          <button onClick={() => navigate('HISTORY')} className="text-xs font-bold text-primary hover:underline">View All</button>
        </div>
        <div className="flex flex-col gap-3">
          <AlertCard 
            type="pets" 
            title="Elephant Spotted" 
            desc="Lone bull elephant sighted near Mile Post 4 crossing." 
            time="10m ago" 
            dist="1.2 km away" 
            severity="DANGER" 
          />
          <AlertCard 
            type="fence" 
            title="Fence Damaged" 
            desc="Electric fence section down at Northern perimeter." 
            time="45m ago" 
            dist="3.5 km away" 
            severity="CAUTION" 
          />
        </div>
      </section>

      {/* Safety & Community Carousel */}
      <section className="mb-10">
        <h3 className="mb-4 text-lg font-bold">Safety & Community</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          <TipCard 
            icon="light_mode" 
            title="Night Safety" 
            desc="Keep perimeter lights on tonight. Avoid walking alone." 
            color="primary"
          />
          <TipCard 
            icon="newspaper" 
            title="Community Meeting" 
            desc="Discussion on new fence installation this Sunday." 
            color="blue-500"
          />
        </div>
      </section>
    </div>
  );
};

const AlertCard: React.FC<{ type: string, title: string, desc: string, time: string, dist: string, severity: string }> = ({ type, title, desc, time, dist, severity }) => (
  <div className="flex items-start gap-4 rounded-2xl bg-surface-dark border border-white/5 p-4 active:bg-white/5 transition-colors">
    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${severity === 'DANGER' ? 'bg-red-500/10 text-red-500' : 'bg-orange-500/10 text-orange-400'}`}>
      <span className="material-symbols-outlined">{type}</span>
    </div>
    <div className="flex flex-1 flex-col">
      <div className="flex justify-between items-start">
        <h4 className="text-sm font-bold text-white">{title}</h4>
        <span className="text-[10px] font-medium text-gray-500">{time}</span>
      </div>
      <p className="text-xs text-gray-400 mt-1">{desc}</p>
      <div className="mt-3 flex items-center gap-2">
        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${severity === 'DANGER' ? 'bg-red-500/10 text-red-400' : 'bg-orange-500/10 text-orange-400'}`}>
          <span className="material-symbols-outlined mr-1 text-[12px]">distance</span>
          {dist}
        </span>
      </div>
    </div>
  </div>
);

const TipCard: React.FC<{ icon: string, title: string, desc: string, color: string }> = ({ icon, title, desc, color }) => (
  <div className="flex w-64 flex-none flex-col gap-3 rounded-2xl bg-surface-dark-alt p-4 border border-white/5">
    <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-${color}/20 text-${color}`}>
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
    </div>
    <div>
      <h5 className="text-sm font-bold text-white">{title}</h5>
      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default Dashboard;
