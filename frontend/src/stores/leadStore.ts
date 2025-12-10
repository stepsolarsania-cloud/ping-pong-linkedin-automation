import { create } from 'zustand';
import type { Lead, ProcessingSession } from '../../../shared/types';

interface LeadStore {
  currentSession: ProcessingSession | null;
  leads: Lead[];
  selectedLeadId: string | null;
  isGoogleAuthenticated: boolean;

  setCurrentSession: (session: ProcessingSession | null) => void;
  setLeads: (leads: Lead[]) => void;
  setSelectedLeadId: (id: string | null) => void;
  setGoogleAuthenticated: (authenticated: boolean) => void;
  reset: () => void;
}

export const useLeadStore = create<LeadStore>((set) => ({
  currentSession: null,
  leads: [],
  selectedLeadId: null,
  isGoogleAuthenticated: false,

  setCurrentSession: (session) => set({ currentSession: session }),
  setLeads: (leads) => set({ leads }),
  setSelectedLeadId: (id) => set({ selectedLeadId: id }),
  setGoogleAuthenticated: (authenticated) => set({ isGoogleAuthenticated: authenticated }),
  reset: () =>
    set({
      currentSession: null,
      leads: [],
      selectedLeadId: null,
    }),
}));
