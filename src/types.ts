export enum View {
  Splash = 'splash',
  Login = 'login',
  Register = 'register',
  Home = 'home',
  Rescue = 'rescue',
  Identify = 'identify',
  Report = 'report',
  Map = 'map',
  Impact = 'impact',
  Explore = 'explore'
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  title: string;
  impactScore: number;
  activeMissions: number;
  pointsToNextLevel: number;
  nextLevelName: string;
}

export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  status: 'LEAST CONCERN' | 'NEAR THREATENED' | 'VULNERABLE' | 'THREATENED' | 'ENDANGERED' | 'CRITICAL';
  description: string;
  image: string;
  location?: string;
  distance?: string;
}

export interface Alert {
  id: string;
  type: 'critical' | 'endangered' | 'info';
  title: string;
  description: string;
  distance: string;
  time: string;
}

export interface ContributionTimeline {
  id: string;
  title: string;
  description: string;
  impact: number;
  time: string;
  type: 'identify' | 'rescue' | 'report';
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // lucide icon name or material symbol name
  colorClass: string;
  earned: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  parts: { text: string }[];
  timestamp: string;
}

export interface RescueCase {
  id: string;
  title: string;
  team: string;
  distance: string;
  status: 'LIVE' | 'IN REVIEW' | 'COMPLETED';
  date: string;
  image?: string;
  timeline: {
    reported: boolean;
    rescued: boolean;
    released: boolean;
  };
}
