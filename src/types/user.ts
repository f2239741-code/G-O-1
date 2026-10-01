export type Role = 'guest' | 'initiate' | 'adept' | 'hierophant' | 'admin' | 'user';
export type UserRole = Role;

export interface User {
  id: string;
  username: string;
  email: string;
  role: Role;
  tier: 'Mortal' | 'Initiate' | 'Adept' | 'Hierophant' | 'Grand Magus';
  walletAddress?: string;
  ignisBalance: number;
  stakedIgnis: number;
  avatarSeed: string;
  reputation: number;
  createdAt: string;
  lastLoginAt: string;
  preferences: {
    ambientAudio: boolean;
    audioFrequency: number;
    visualIntensity: 'low' | 'medium' | 'high';
    themeMode: 'cyber-dark' | 'obsidian-gold' | 'blood-rune';
  };
}

export interface SanctumJournalEntry {
  id: string;
  timestamp: string;
  title: string;
  spreadType: string;
  cards: string[];
  prophecy: string;
  userNotes?: string;
  tags: string[];
  synced: boolean;
}
