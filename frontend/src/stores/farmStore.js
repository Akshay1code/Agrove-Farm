import { create } from 'zustand';

const KEY = 'agrove.selectedFarmId';
const read = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const write = (id) => { try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch { /* storage is optional */ } };

export const useFarmStore = create((set) => ({
  selectedFarmId: read(),
  setSelectedFarmId: (selectedFarmId) => { write(selectedFarmId); set({ selectedFarmId }); },
}));
