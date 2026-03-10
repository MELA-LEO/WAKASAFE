// Incident types and mock data
export type IncidentType =
  | 'kidnapping'
  | 'robbery'
  | 'suspicious'
  | 'checkpoint'
  | 'fire'
  | 'accident'
  | 'assault'
  | 'patrol';

export type IncidentSeverity = 'low' | 'moderate' | 'severe';

export interface Incident {
  id: string;
  type: IncidentType;
  location: string;
  lat: number;
  lng: number;
  description: string;
  timestamp: Date;
  severity: IncidentSeverity;
  reports: number;
  resolved: boolean;
}

// Mock incidents for MVP
export const mockIncidents: Incident[] = [
  {
    id: '1',
    type: 'checkpoint',
    location: 'Enugu-Onitsha Road, km 45',
    lat: 6.2,
    lng: 7.1,
    description: 'Illegal checkpoint blocking traffic. Multiple reports of extortion.',
    timestamp: new Date(Date.now() - 30 * 60000), // 30 mins ago
    severity: 'severe',
    reports: 12,
    resolved: false,
  },
  {
    id: '2',
    type: 'robbery',
    location: 'Aba Ring Road',
    lat: 5.12,
    lng: 7.35,
    description: 'Armed robbery reported. Victims stopped around 2 PM.',
    timestamp: new Date(Date.now() - 2 * 60 * 60000), // 2 hours ago
    severity: 'severe',
    reports: 8,
    resolved: false,
  },
  {
    id: '3',
    type: 'suspicious',
    location: 'Owerri-Umuahia Road',
    lat: 5.5,
    lng: 7.2,
    description: 'Suspicious activity reported near the road. Travelers advised to be cautious.',
    timestamp: new Date(Date.now() - 1.5 * 60 * 60000), // 1.5 hours ago
    severity: 'moderate',
    reports: 5,
    resolved: false,
  },
  {
    id: '4',
    type: 'accident',
    location: 'Onitsha-Awka expressway',
    lat: 6.19,
    lng: 6.93,
    description: 'Multi-vehicle accident. Emergency services on site.',
    timestamp: new Date(Date.now() - 45 * 60000), // 45 mins ago
    severity: 'moderate',
    reports: 15,
    resolved: false,
  },
  {
    id: '5',
    type: 'patrol',
    location: 'Enugu city center',
    lat: 6.45,
    lng: 7.53,
    description: 'Police patrol spotted in area.',
    timestamp: new Date(Date.now() - 10 * 60000), // 10 mins ago
    severity: 'low',
    reports: 3,
    resolved: false,
  },
  {
    id: '6',
    type: 'suspicious',
    location: 'Abakaliki-Afikpo road',
    lat: 6.3,
    lng: 8.2,
    description: 'Group of armed individuals reported. Exercise caution.',
    timestamp: new Date(Date.now() - 90 * 60000), // 90 mins ago
    severity: 'severe',
    reports: 6,
    resolved: false,
  },
];

// Helper to get color based on severity
export function getSeverityColor(
  severity: IncidentSeverity
): 'green' | 'yellow' | 'red' {
  switch (severity) {
    case 'low':
      return 'green';
    case 'moderate':
      return 'yellow';
    case 'severe':
      return 'red';
  }
}

// Helper to get icon based on incident type
export function getIncidentIcon(type: IncidentType): string {
  switch (type) {
    case 'kidnapping':
      return '⚠️';
    case 'robbery':
      return '💰';
    case 'suspicious':
      return '🔍';
    case 'checkpoint':
      return '🚓';
    case 'fire':
      return '🔥';
    case 'accident':
      return '🚗';
    case 'assault':
      return '⚡';
    case 'patrol':
      return '👮';
    default:
      return '📍';
  }
}

// Calculate time ago string
export function timeAgo(date: Date): string {
  const now = new Date();
  const secondsElapsed = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (secondsElapsed < 60) return 'now';
  if (secondsElapsed < 3600)
    return `${Math.floor(secondsElapsed / 60)}m ago`;
  if (secondsElapsed < 86400)
    return `${Math.floor(secondsElapsed / 3600)}h ago`;
  return `${Math.floor(secondsElapsed / 86400)}d ago`;
}
