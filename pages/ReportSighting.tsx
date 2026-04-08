
import React, { useState } from 'react';
import { Page, Incident } from '../types';
import { storageService } from '../services/storageService';

interface ReportSightingProps {
  navigate: (page: Page) => void;
  isOnline: boolean;
}

const ReportSighting: React.FC<ReportSightingProps> = ({ navigate, isOnline }) => {
  const [count, setCount] = useState(1);
  const [behavior, setBehavior] = useState('Walking');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    const newIncident: Incident = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'SIGHTING',
      location: 'Sigiriya Rd, Dambulla',
      distance: 'Local',
      timestamp: new Date(),
      status: 'NEW',
      description: `${count} elephant(s) seen ${behavior.toLowerCase()}`,
      severity: count > 3 ? 'SEVERE' : 'MODERATE',
      isOffline: !isOnline
    };

    if (isOnline) {
      storageService.saveIncident(newIncident);
    } else {
      storageService.queueOfflineIncident(newIncident);
    }

    // Artificial delay for UX
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('DASHBOARD');
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark animate-in fade-in slide-in-from-right-4 duration-300">
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 bg-background-dark/95 backdrop-blur-sm border-b border-white/5">
        <button onClick={() => navigate('DASHBOARD')} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Report Sighting</h1>
        <button onClick={() => navigate('DASHBOARD')} className="text-sm font-medium text-gray-500">Cancel</button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-32">
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Location</h2>
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-4 bg-surface-dark shadow-xl">
             <img src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?q=80&w=400" className="w-full h-full object-cover opacity-50" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full animate-ping absolute"></div>
                <div className="w-4 h-4 bg-primary border-2 border-white rounded-full z-10 shadow-lg"></div>
             </div>
             <button className="absolute bottom-3 right-3 bg-surface-dark p-2 rounded-full border border-white/10 text-primary">
                <span className="material-symbols-outlined text-[20px]">my_location</span>
             </button>
          </div>
          <div className="relative flex items-center">
            <span className="absolute left-4 material-symbols-outlined text-gray-500">pin_drop</span>
            <input 
              readOnly 
              className="w-full h-14 pl-12 pr-4 bg-surface-dark border border-border-dark rounded-xl text-white text-sm" 
              value="Sigiriya Rd, Dambulla" 
            />
            <span className="absolute right-4 text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded">GPS</span>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">The Animals</h2>
          <div className="mb-6">
            <label className="block mb-3 text-xs font-bold text-gray-500 uppercase tracking-widest">How many elephants?</label>
            <div className="flex items-center justify-between bg-surface-dark border border-border-dark rounded-2xl p-2 h-16 shadow-inner">
              <button onClick={() => setCount(Math.max(1, count - 1))} className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-white active:bg-white/10">
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="text-2xl font-bold">{count}</span>
              <button onClick={() => setCount(count + 1)} className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary text-black active:scale-95 transition-all">
                <span className="material-symbols-outlined font-bold">add</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block mb-3 text-xs font-bold text-gray-500 uppercase tracking-widest">What are they doing?</label>
            <div className="flex flex-wrap gap-2">
              {['Walking', 'Eating', 'Aggressive', 'Crossing Road'].map(b => (
                <button 
                  key={b}
                  onClick={() => setBehavior(b)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold border transition-all ${behavior === b ? 'bg-primary border-primary text-black shadow-lg shadow-primary/20' : 'bg-surface-dark border-border-dark text-gray-400'}`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Evidence</h2>
          <button className="w-full h-32 border-2 border-dashed border-border-dark rounded-2xl flex flex-col items-center justify-center bg-surface-dark/40 hover:bg-surface-dark transition-colors gap-2 group">
            <div className="w-12 h-12 rounded-full bg-border-dark/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-[28px]">add_a_photo</span>
            </div>
            <span className="text-sm font-medium text-gray-400">Tap to upload media</span>
          </button>
        </section>

        <div className="text-center">
          <p className="text-[10px] text-gray-500 flex items-center justify-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">wifi_off</span>
            {!isOnline ? 'Report will be saved to outbox for later sync.' : 'Secure real-time transmission enabled.'}
          </p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-background-dark/95 backdrop-blur-md border-t border-white/5 z-40">
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-green-400 text-black font-bold text-lg h-16 rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
        >
          {isSubmitting ? (
            <div className="animate-spin h-6 w-6 border-2 border-black border-t-transparent rounded-full"></div>
          ) : (
            <>
              SUBMIT REPORT
              <span className="material-symbols-outlined font-bold">send</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ReportSighting;
