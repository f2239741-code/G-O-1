import { SanctumJournalEntry } from '../types/user';

const STORAGE_KEYS = {
  JOURNAL: 'lucifera_sanctum_journal_v1',
  CHAT_HISTORY: 'lucifera_oracle_chat_v1',
  USER_SESSION: 'lucifera_auth_session_v1',
  OFFLINE_QUEUE: 'lucifera_offline_mutation_queue_v1',
  PREFERENCES: 'lucifera_preferences_v1',
};

export interface OfflineMutation {
  id: string;
  endpoint: string;
  payload: Record<string, unknown>;
  timestamp: number;
}

class OfflineStorageEngine {
  public getJournalEntries(): SanctumJournalEntry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOURNAL);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  public saveJournalEntry(entry: SanctumJournalEntry) {
    const list = this.getJournalEntries();
    const existingIndex = list.findIndex(e => e.id === entry.id);
    if (existingIndex >= 0) {
      list[existingIndex] = entry;
    } else {
      list.unshift(entry);
    }
    localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(list));
  }

  public deleteJournalEntry(id: string) {
    const list = this.getJournalEntries().filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.JOURNAL, JSON.stringify(list));
  }

  public queueOfflineMutation(endpoint: string, payload: Record<string, unknown>) {
    try {
      const currentQueue: OfflineMutation[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE) || '[]');
      currentQueue.push({
        id: `mut_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        endpoint,
        payload,
        timestamp: Date.now(),
      });
      localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(currentQueue));
    } catch (e) {
      console.warn('Offline queue storage error', e);
    }
  }

  public async processOfflineQueue(): Promise<number> {
    try {
      const queue: OfflineMutation[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE) || '[]');
      if (queue.length === 0) return 0;

      const remaining: OfflineMutation[] = [];
      let processed = 0;

      for (const item of queue) {
        try {
          const res = await fetch(item.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item.payload),
          });
          if (res.ok) {
            processed++;
          } else {
            remaining.push(item);
          }
        } catch {
          remaining.push(item);
        }
      }

      localStorage.setItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.stringify(remaining));
      return processed;
    } catch {
      return 0;
    }
  }
}

export const offlineStorage = new OfflineStorageEngine();
