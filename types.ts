
export type Page = 'LOGIN' | 'REGISTER' | 'DASHBOARD' | 'MAP' | 'REPORT_SIGHTING' | 'REPORT_DAMAGE' | 'HISTORY' | 'SAFETY' | 'SETTINGS';

export interface Incident {
  id: string;
  type: 'SIGHTING' | 'DAMAGE' | 'ALERT';
  subtype?: string;
  location: string;
  distance: string;
  timestamp: Date;
  status: 'NEW' | 'IN_PROGRESS' | 'RESOLVED';
  description: string;
  severity: 'MINOR' | 'MODERATE' | 'SEVERE' | 'CRITICAL';
  image?: string;
  isOffline?: boolean;
}

export interface User {
  name: string;
  role: 'VILLAGER' | 'OFFICER' | 'ADMIN';
  village: string;
  avatar: string;
}
