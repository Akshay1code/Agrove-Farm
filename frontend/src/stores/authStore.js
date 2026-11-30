import { create } from 'zustand';

const storage = typeof sessionStorage === 'undefined' ? null : sessionStorage;
const initialToken = storage?.getItem('ag_token') || null;

export const useAuthStore = create((set) => ({
  accessToken: initialToken,
  setAccessToken: (accessToken) => set({ accessToken }),
  clearAccessToken: () => set({ accessToken: null }),
}));

export const authState = {
  getToken: () => useAuthStore.getState().accessToken,
  setToken: (accessToken) => {
    useAuthStore.getState().setAccessToken(accessToken);
    storage?.setItem('ag_token', accessToken);
  },
  clearToken: () => {
    useAuthStore.getState().clearAccessToken();
    storage?.removeItem('ag_token');
  },
};
