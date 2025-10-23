import { create } from 'zustand';
import { Match } from '@/types';

interface MatchStore {
  currentMatch: Match | null;
  matches: Match[];
  setCurrentMatch: (match: Match | null) => void;
  setMatches: (matches: Match[]) => void;
  updateMatch: (matchId: string, updates: Partial<Match>) => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  currentMatch: null,
  matches: [],
  setCurrentMatch: (match) => set({ currentMatch: match }),
  setMatches: (matches) => set({ matches }),
  updateMatch: (matchId, updates) =>
    set((state) => ({
      matches: state.matches.map((m) =>
        m.id === matchId ? { ...m, ...updates } : m
      ),
      currentMatch: state.currentMatch?.id === matchId
        ? { ...state.currentMatch, ...updates }
        : state.currentMatch,
    })),
}));
