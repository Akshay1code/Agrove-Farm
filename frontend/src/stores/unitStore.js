import { create } from 'zustand';
import { unitService } from '../services/unitService';

let inFlight = null;

export const useUnitStore = create((set, get) => ({
  units: [],
  grouped: {},
  loaded: false,
  loading: false,
  error: null,
  loadUnits: async (force = false) => {
    if (get().loaded && !force) return get().grouped;
    if (inFlight && !force) return inFlight;
    set({ loading: true, error: null });
    inFlight = unitService.getUnits()
      .then((res) => {
        const units = res?.units || [];
        const grouped = res?.grouped || {};
        set({ units, grouped, loaded: true, loading: false, error: null });
        return grouped;
      })
      .catch((err) => {
        set({ loading: false, error: err?.message || 'Failed to load units' });
        return get().grouped;
      })
      .finally(() => {
        inFlight = null;
      });
    return inFlight;
  },
  resetUnits: () => {
    inFlight = null;
    set({ units: [], grouped: {}, loaded: false, loading: false, error: null });
  },
}));
