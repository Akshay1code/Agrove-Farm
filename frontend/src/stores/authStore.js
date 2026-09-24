import { create } from 'zustand';

const initialToken = sessionStorage.getItem('ag_token');

export const useAuthStore = create((set) => ({
  accessToken: initialToken,
  setAccessToken: (accessToken) => set({ accessToken }),
  clearAccessToken: () => set({ accessToken: null }),
}));

export const authState = {
  getToken: () => useAuthStore.getState().accessToken,
  setToken: (accessToken) => {
    useAuthStore.getState().setAccessToken(accessToken);
    sessionStorage.setItem('ag_token', accessToken);
  },
  clearToken: () => {
    useAuthStore.getState().clearAccessToken();
    sessionStorage.removeItem('ag_token');
  },
};
