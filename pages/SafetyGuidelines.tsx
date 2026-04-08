
import React from 'react';
import { Page } from '../types';

interface SafetyGuidelinesProps {
  navigate: (page: Page) => void;
}

const SafetyGuidelines: React.FC<SafetyGuidelinesProps> = ({ navigate }) => {
  return (
    <div className="flex flex-col bg-background-dark animate-in fade-in duration-500">
      <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold">Safety Guidelines</h1>
        <button className="flex items-center gap-1.5 bg-red-600 text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-lg animate-pulse">
          <span className="material-symbols-outlined text-[16px]">sos</span>
          SOS CALL
        </button>
      </header>

      <div className="relative w-full h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background-dark z-10"></div>
        <img src="https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?q=80&w=1280" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="inline-block px-2 py-1 mb-2 text-[10px] font-bold text-black bg-primary rounded uppercase tracking-wider">Essential Guide</span>
          <h2 className="text-2xl font-bold text-white leading-tight">Staying safe around Wild Elephants</h2>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-6">
        <section>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Core Safety Rules</h3>
          <div className="flex flex-col gap-3">
            <SafetyAccordion 
              icon="straighten" 
              color="blue-400" 
              title="Maintain Safe Distance (30m+)" 
              desc="Always keep at least 30 meters between you and an elephant. If they change behavior, retreat slowly."
            />
            <SafetyAccordion 
              icon="volume_off" 
              color="orange-400" 
              title="Avoid Loud Noises" 
              desc="Turn off engines and avoid honking. Sudden noises can provoke a defensive charge."
            />
            <SafetyAccordion 
              icon="no_flash" 
              color="red-400" 
              title="No Flash Photography" 
              desc="Camera flashes can blind and startle elephants, especially at night. Never use them."
            />
            <SafetyAccordion 
              icon="directions_run" 
              color="purple-400" 
              title="Retreat Slowly - Don't Run" 
              desc="Running can trigger predatory chase behavior. Back away slowly while facing the animal."
            />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Visual Guide</h3>
            <button className="text-primary text-xs font-bold">Full Manual</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <VisualCard 
              type="DO" 
              img="https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=300" 
              text="Wait quietly for crossing" 
              color="primary"
              icon="check"
            />
            <VisualCard 
              type="DON'T" 
              img="https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=300" 
              text="Attempt to touch or feed" 
              color="red-500"
              icon="close"
            />
          </div>
        </section>

        <section className="pb-10">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Educational Video</h3>
          <div className="relative aspect-video rounded-2xl overflow-hidden group shadow-xl">
             <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                   <span className="material-symbols-outlined text-[40px] ml-1">play_arrow</span>
                </div>
             </div>
             <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-bold text-white">Elephant Body Language</p>
                <p className="text-[10px] text-gray-400">3 min watch • Expert Guide</p>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const SafetyAccordion: React.FC<{ icon: string, color: string, title: string, desc: string }> = ({ icon, color, title, desc }) => (
  <details className="group bg-surface-dark rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 open:border-primary/50">
    <summary className="flex cursor-pointer items-center justify-between p-4 list-none group-open:bg-white/5 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center`} style={{ color }}>
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <p className="text-xs font-bold text-white">{title}</p>
      </div>
      <span className="material-symbols-outlined text-gray-500 transition-transform group-open:rotate-180">expand_more</span>
    </summary>
    <div className="px-4 pb-4 pt-2 text-xs text-gray-400 leading-relaxed pl-15">
      {desc}
    </div>
  </details>
);

const VisualCard: React.FC<{ type: string, img: string, text: string, color: string, icon: string }> = ({ type, img, text, color, icon }) => (
  <div className="bg-surface-dark p-3 rounded-2xl border border-white/5">
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
       <img src={img} className="w-full h-full object-cover opacity-80" />
       <div className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-lg bg-${color} text-white`}>
          <span className="material-symbols-outlined text-[16px] font-bold">{icon}</span>
       </div>
    </div>
    <p className={`text-[10px] font-bold mb-1`} style={{ color: color.includes('primary') ? '#13ec37' : '#ef4444' }}>{type}</p>
    <p className="text-[10px] text-gray-400 leading-tight">{text}</p>
  </div>
);

export default SafetyGuidelines;
