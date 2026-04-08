
import React, { useState } from 'react';
import { Page, Incident } from '../types';
import { storageService } from '../services/storageService';

interface ReportDamageProps {
  navigate: (page: Page) => void;
  isOnline: boolean;
}

const ReportDamage: React.FC<ReportDamageProps> = ({ navigate, isOnline }) => {
  const [type, setType] = useState('Crops');
  const [severity, setSeverity] = useState(2);
  const [desc, setDesc] = useState('');

  const handleSubmit = () => {
    const newIncident: Incident = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'DAMAGE',
      subtype: type,
      location: 'Sigiriya Road, Dambulla',
      distance: 'Local',
      timestamp: new Date(),
      status: 'NEW',
      description: desc,
      severity: severity === 1 ? 'MINOR' : severity === 2 ? 'MODERATE' : 'SEVERE',
      isOffline: !isOnline
    };

    if (isOnline) storageService.saveIncident(newIncident);
    else storageService.queueOfflineIncident(newIncident);

    navigate('DASHBOARD');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 bg-background-dark/95 backdrop-blur-md border-b border-white/5">
        <button onClick={() => navigate('DASHBOARD')} className="w-10 h-10 flex items-center justify-center rounded-full">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-10">Report Damage</h1>
      </header>

      <main className="p-4 flex flex-col gap-6 pb-32">
        <section>
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl mb-4">
             <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=600" className="w-full h-full object-cover opacity-60" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">
                <span className="material-symbols-outlined text-[40px] fill-1">location_on</span>
             </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Incident Location</label>
            <div className="flex items-center bg-surface-dark border border-border-dark rounded-xl h-14 px-4 gap-3">
              <span className="material-symbols-outlined text-gray-400">search</span>
              <input readOnly className="flex-1 bg-transparent border-none text-white text-sm" value="Sigiriya Road, Dambulla" />
              <button className="text-primary text-xs font-bold">Edit</button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4">Type of Damage</h3>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {['Crops', 'Property', 'Fence', 'Vehicle'].map(t => (
              <button 
                key={t}
                onClick={() => setType(t)}
                className={`flex-none px-6 py-3 rounded-full text-xs font-bold transition-all border ${type === t ? 'bg-primary border-primary text-black' : 'bg-surface-dark border-border-dark text-gray-400'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold">Extent of Damage</h3>
            <span className="text-primary font-bold text-[10px] bg-primary/10 px-2 py-1 rounded">
              {severity === 1 ? 'Minor' : severity === 2 ? 'Medium' : 'Severe'}
            </span>
          </div>
          <div className="px-2">
            <input 
              type="range" 
              min="1" max="3" step="1" 
              value={severity}
              onChange={(e) => setSeverity(parseInt(e.target.value))}
              className="w-full h-1.5 bg-border-dark rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
              <span>Minor</span>
              <span>Moderate</span>
              <span>Severe</span>
            </div>
          </div>
        </section>

        <section>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Description</label>
          <textarea 
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full h-32 bg-surface-dark border border-border-dark rounded-2xl text-white text-sm p-4 focus:ring-primary focus:border-primary resize-none" 
            placeholder="Describe the incident..."
          />
          <div className="text-right text-[10px] text-gray-500 mt-1">{desc.length}/300</div>
        </section>

        <section>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">Evidence</label>
          <div className="w-full h-32 border-2 border-dashed border-border-dark bg-surface-dark/20 rounded-2xl flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-surface-dark transition-all">
             <div className="w-10 h-10 rounded-full bg-border-dark/20 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined">add_a_photo</span>
             </div>
             <p className="text-xs font-bold text-gray-500">Tap to upload photos</p>
             <p className="text-[10px] text-gray-600">Max 5 photos</p>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-background-dark/95 backdrop-blur-md border-t border-white/5 z-40">
        <button 
          onClick={handleSubmit}
          className="w-full bg-primary h-16 rounded-2xl text-black font-bold text-lg shadow-xl shadow-primary/20 active:scale-95 transition-all"
        >
          Submit Report
        </button>
        <div className="flex items-center justify-center gap-2 mt-3 text-[10px] text-gray-500">
          <span className="material-symbols-outlined text-[16px]">wifi_off</span>
          <span>Report will be saved to outbox if offline</span>
        </div>
      </div>
    </div>
  );
};

export default ReportDamage;
