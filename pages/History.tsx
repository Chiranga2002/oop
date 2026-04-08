
import React, { useState, useEffect } from 'react';
import { Page, Incident } from '../types';
import { storageService } from '../services/storageService';

interface HistoryProps {
  navigate: (page: Page) => void;
}

const History: React.FC<HistoryProps> = ({ navigate }) => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [offlineQueue, setOfflineQueue] = useState<Incident[]>([]);

  useEffect(() => {
    setIncidents(storageService.getIncidents());
    setOfflineQueue(storageService.getOfflineQueue());
  }, []);

  return (
    <div className="flex flex-col bg-background-dark min-h-screen">
      <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between">
        <button onClick={() => navigate('DASHBOARD')} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Incident History</h1>
        <button className="text-primary">
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </header>

      <main className="p-4 flex flex-col gap-6">
        {/* Sync Section if offline items exist */}
        {offlineQueue.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-orange-500 uppercase tracking-widest">Pending Sync ({offlineQueue.length})</h3>
              <button 
                onClick={() => {
                  // Simulate sync
                  const all = [...offlineQueue, ...incidents];
                  storageService.clearOfflineQueue();
                  setIncidents(all);
                  setOfflineQueue([]);
                }}
                className="text-xs font-bold text-primary flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">sync</span>
                Sync Now
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {offlineQueue.map(inc => (
                <HistoryItem key={inc.id} incident={inc} isOffline />
              ))}
            </div>
          </section>
        )}

        <section>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Past Reports</h3>
          <div className="flex flex-col gap-3">
            {incidents.length === 0 && offlineQueue.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-30">
                <span className="material-symbols-outlined text-[60px] mb-4">history</span>
                <p className="text-sm">No reports yet</p>
              </div>
            ) : (
              incidents.map(inc => (
                <HistoryItem key={inc.id} incident={inc} />
              ))
            )}
            
            {/* Mock History Items for visual richness */}
            {incidents.length === 0 && offlineQueue.length === 0 && (
              <>
                <HistoryItem 
                  incident={{
                    id: '1',
                    type: 'DAMAGE',
                    subtype: 'Crop Raid',
                    location: 'Galgamuwa, Sector 4',
                    timestamp: new Date(Date.now() - 86400000),
                    status: 'RESOLVED',
                    description: 'Heavy damage to paddy field. Herd of 12.',
                    severity: 'SEVERE',
                    distance: '2.4km'
                  }}
                />
                <HistoryItem 
                  incident={{
                    id: '2',
                    type: 'SIGHTING',
                    location: 'Habarana Buffer Zone',
                    timestamp: new Date(Date.now() - 172800000),
                    status: 'RESOLVED',
                    description: 'Lone bull crossing road.',
                    severity: 'MINOR',
                    distance: '5.1km'
                  }}
                />
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

const HistoryItem: React.FC<{ incident: Incident, isOffline?: boolean }> = ({ incident, isOffline }) => (
  <div className={`relative overflow-hidden rounded-2xl bg-surface-dark border border-white/5 p-4 flex gap-4 items-center ${isOffline ? 'ring-1 ring-orange-500/30' : ''}`}>
    <div className={`flex size-12 shrink-0 items-center justify-center rounded-full ${incident.type === 'DAMAGE' ? 'bg-red-500/10 text-red-500' : 'bg-primary/10 text-primary'}`}>
      <span className="material-symbols-outlined">{incident.type === 'DAMAGE' ? 'agriculture' : 'visibility'}</span>
    </div>
    <div className="flex-1">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">{incident.subtype || incident.type}</h3>
          <p className="text-[10px] text-gray-500">{incident.location}</p>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider ${incident.status === 'RESOLVED' ? 'border-gray-700 text-gray-500' : 'border-primary/30 text-primary'}`}>
          {incident.status}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px]">
        <span className="text-gray-400">{incident.timestamp.toLocaleDateString()}</span>
        {isOffline && (
          <span className="flex items-center gap-1 text-orange-500 font-bold">
            <span className="material-symbols-outlined text-[12px]">wifi_off</span>
            Local Only
          </span>
        )}
      </div>
    </div>
  </div>
);

export default History;
