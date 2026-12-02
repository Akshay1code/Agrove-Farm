import { apiRequest, resolveApiUrl } from './apiClient';
import { authState } from '../stores/authStore';
import { useFarmStore } from '../stores/farmStore';
import { useUnitStore } from '../stores/unitStore';

const API_BASE_URL = resolveApiUrl('/farm/auth');

/** Persist the JWT access-token so farm/task services can attach it to requests */
export const tokenStore = {
  get: authState.getToken,
  set: authState.setToken,
  clear: authState.clearToken,
};

/** Attach Authorization header if a token is available */
export const authHeaders = (extra = {}) => {
  const token = tokenStore.get();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
};

export const authService = {
  refresh: async () => {
    const response = await fetch(`${API_BASE_URL}/refresh`, {
      method: 'GET',
      credentials: 'include',
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || data.msg || 'Session expired');
    if (data.token) tokenStore.set(data.token);
    return data;
  },
  login: async (username, password) => {
    const response = await fetch(`${API_BASE_URL}/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.msg || 'Login failed');
    }

    // Backend returns { token: <accessToken> } — persist for further requests
    if (data.token) {
      useFarmStore.getState().setSelectedFarmId('');
      useUnitStore.getState().resetUnits();
      tokenStore.set(data.token);
    }

    return data;
  },

  profile: async () => {
    return apiRequest(`${API_BASE_URL}/profile`, {
      method: 'GET',
      headers: authHeaders(),
      credentials: 'include',
    }).then((data) => data.result || data);
  },
  update: async (profileData) => apiRequest(`${API_BASE_URL}/update`, { method: 'PATCH', headers: authHeaders(), credentials: 'include', body: JSON.stringify(profileData) }),
  deleteAccount: async () => apiRequest(`${API_BASE_URL}/delete`, { method: 'DELETE', headers: authHeaders(), credentials: 'include' }),

  signup: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.msg || 'Signup failed');
    }

    return data;
  },

  sendSignupOtp: async (email) => {
    const response = await fetch(`${API_BASE_URL}/create-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || data.msg || 'Unable to send OTP');
    return data;
  },

  verifySignupOtp: async (email, otp) => {
    const response = await fetch(`${API_BASE_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: String(otp) }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || data.msg || 'Invalid OTP');
    return data;
  },

  logout: async () => {
    try {
      await fetch(`${API_BASE_URL}/logout`, {
        method: 'POST',
        headers: authHeaders(),
        credentials: 'include',
      });
    } finally {
      tokenStore.clear();
      useFarmStore.getState().setSelectedFarmId('');
      useUnitStore.getState().resetUnits();
    }
  },
};
