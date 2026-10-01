import { useSyncExternalStore } from 'react';
import { User, SanctumJournalEntry, Role } from '../types/user';
import { AuthSession } from '../types/session';
import { offlineStorage } from '../lib/offlineSync';

const ANONYMOUS_USER_STORAGE_KEY = 'lucifera_anonymous_user_v1';

// Default initial Seeker state - purely local & anonymous
const DEFAULT_SEEKER_USER: User = {
  id: 'usr_initiate_seeker',
  username: 'Ember_Seeker',
  email: 'seeker@sanctum.lucifera',
  role: 'initiate',
  tier: 'Initiate',
  ignisBalance: 120,
  stakedIgnis: 0,
  avatarSeed: 'ember_seeker',
  reputation: 100,
  createdAt: new Date().toISOString(),
  lastLoginAt: new Date().toISOString(),
  preferences: {
    ambientAudio: false,
    audioFrequency: 432,
    visualIntensity: 'high',
    themeMode: 'cyber-dark',
  },
};

export interface UserStoreState {
  user: User;
  session: AuthSession | null;
  isAuthenticated: boolean;
  journalEntries: SanctumJournalEntry[];
  isOffline: boolean;
  setOfflineStatus: (offline: boolean) => void;
  login: (identity: string, pass?: string) => Promise<boolean>;
  loginWithGoogle: (email: string, name?: string, avatarUrl?: string) => Promise<boolean>;
  sendPhoneOtp: (phoneNumber: string) => Promise<{ success: boolean; message: string; demoOtp?: string }>;
  verifyPhoneOtp: (phoneNumber: string, code: string) => Promise<boolean>;
  loginWithMagicLink: (email: string) => Promise<boolean>;
  register: (username: string, email: string, password: string, role?: Role) => Promise<boolean>;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
  addJournalEntry: (entry: Omit<SanctumJournalEntry, 'id' | 'timestamp' | 'synced'>) => void;
  deleteJournalEntry: (id: string) => void;
  claimFaucet: () => Promise<number>;
  stakeIgnis: (amount: number, targetTier: User['tier']) => Promise<boolean>;
  burnIgnis: (amount: number) => boolean;
}

// Custom hook / shared store implementation
let globalUserState: User = DEFAULT_SEEKER_USER;
let globalJournal: SanctumJournalEntry[] = [];
let globalIsOffline = typeof navigator !== 'undefined' ? !navigator.onLine : false;
let userVersion = 0;
let userListeners: Array<() => void> = [];

function notify() {
  userVersion++;
  userListeners.forEach(l => l());
}

function subscribeUser(callback: () => void) {
  userListeners.push(callback);
  return () => {
    userListeners = userListeners.filter(l => l !== callback);
  };
}

function getUserSnapshot() {
  return userVersion;
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    globalIsOffline = false;
    notify();
  });
  window.addEventListener('offline', () => {
    globalIsOffline = true;
    notify();
  });
}

// Load initial state from local browser storage
try {
  const savedUser = localStorage.getItem(ANONYMOUS_USER_STORAGE_KEY);
  if (savedUser) {
    const parsed = JSON.parse(savedUser);
    if (parsed && parsed.id) {
      // Force non-admin role in public build
      globalUserState = {
        ...DEFAULT_SEEKER_USER,
        ...parsed,
        role: 'initiate',
      };
    }
  }
  globalJournal = offlineStorage.getJournalEntries();
} catch {
  // fallback
}
var globalUser = globalUserState;

export function useUserStore(): UserStoreState {
  useSyncExternalStore(subscribeUser, getUserSnapshot);

  const setOfflineStatus = (offline: boolean) => {
    globalIsOffline = offline;
    notify();
  };

  const register = async (username: string): Promise<boolean> => {
    globalUser = {
      ...globalUser,
      username: username || 'Ember_Seeker',
    };
    localStorage.setItem(ANONYMOUS_USER_STORAGE_KEY, JSON.stringify(globalUser));
    notify();
    return true;
  };

  const login = async (identity: string): Promise<boolean> => {
    globalUser = {
      ...globalUser,
      username: identity || 'Ember_Seeker',
    };
    localStorage.setItem(ANONYMOUS_USER_STORAGE_KEY, JSON.stringify(globalUser));
    notify();
    return true;
  };

  const loginWithGoogle = async (_email: string, name?: string): Promise<boolean> => {
    return login(name || 'Ember_Seeker');
  };

  const sendPhoneOtp = async (): Promise<{ success: boolean; message: string; demoOtp?: string }> => {
    return { success: true, message: 'Local session verified.' };
  };

  const verifyPhoneOtp = async (): Promise<boolean> => {
    return true;
  };

  const loginWithMagicLink = async (email: string): Promise<boolean> => {
    return login(email);
  };

  const logout = () => {
    globalUser = DEFAULT_SEEKER_USER;
    localStorage.removeItem(ANONYMOUS_USER_STORAGE_KEY);
    notify();
  };

  const updateUser = (partial: Partial<User>) => {
    // Prevent client escalation to admin
    const safePartial = { ...partial };
    if (safePartial.role && safePartial.role === 'admin') {
      delete safePartial.role;
    }
    globalUser = { ...globalUser, ...safePartial };
    localStorage.setItem(ANONYMOUS_USER_STORAGE_KEY, JSON.stringify(globalUser));
    notify();
  };

  const addJournalEntry = (entry: Omit<SanctumJournalEntry, 'id' | 'timestamp' | 'synced'>) => {
    const newEntry: SanctumJournalEntry = {
      ...entry,
      id: `jnl_${Date.now()}`,
      timestamp: new Date().toISOString(),
      synced: !globalIsOffline,
    };
    offlineStorage.saveJournalEntry(newEntry);
    globalJournal = offlineStorage.getJournalEntries();
    notify();
  };

  const deleteJournalEntry = (id: string) => {
    offlineStorage.deleteJournalEntry(id);
    globalJournal = offlineStorage.getJournalEntries();
    notify();
  };

  const claimFaucet = async (): Promise<number> => {
    const reward = 50;
    updateUser({ ignisBalance: (globalUser.ignisBalance || 0) + reward });
    return reward;
  };

  const stakeIgnis = async (amount: number, targetTier: User['tier']): Promise<boolean> => {
    if (globalUser.ignisBalance < amount) return false;
    updateUser({
      ignisBalance: globalUser.ignisBalance - amount,
      stakedIgnis: (globalUser.stakedIgnis || 0) + amount,
      tier: targetTier,
    });
    return true;
  };

  const burnIgnis = (amount: number): boolean => {
    if (amount <= 0) return true;
    if (globalUser.ignisBalance < amount) return false;
    updateUser({ ignisBalance: globalUser.ignisBalance - amount });
    return true;
  };

  return {
    user: globalUser,
    session: null,
    isAuthenticated: false,
    journalEntries: globalJournal,
    isOffline: globalIsOffline,
    setOfflineStatus,
    login,
    loginWithGoogle,
    sendPhoneOtp,
    verifyPhoneOtp,
    loginWithMagicLink,
    register,
    logout,
    updateUser,
    addJournalEntry,
    deleteJournalEntry,
    claimFaucet,
    stakeIgnis,
    burnIgnis,
  };
}
