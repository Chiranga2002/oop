
import { Incident } from '../types';

const INCIDENTS_KEY = 'pa_incidents';
const OFFLINE_QUEUE_KEY = 'pa_offline_queue';

export const storageService = {
  getIncidents: (): Incident[] => {
    const data = localStorage.getItem(INCIDENTS_KEY);
    return data ? JSON.parse(data, (key, value) => 
      key === 'timestamp' ? new Date(value) : value
    ) : [];
  },

  saveIncident: (incident: Incident) => {
    const incidents = storageService.getIncidents();
    localStorage.setItem(INCIDENTS_KEY, JSON.stringify([incident, ...incidents]));
  },

  queueOfflineIncident: (incident: Incident) => {
    const queue = storageService.getOfflineQueue();
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify([incident, ...queue]));
  },

  getOfflineQueue: (): Incident[] => {
    const data = localStorage.getItem(OFFLINE_QUEUE_KEY);
    return data ? JSON.parse(data, (key, value) => 
      key === 'timestamp' ? new Date(value) : value
    ) : [];
  },

  clearOfflineQueue: () => {
    localStorage.removeItem(OFFLINE_QUEUE_KEY);
  }
};
