const API_BASE_URL = 'http://localhost:3000/farm/auth';

/** Persist the JWT access-token so farm/task services can attach it to requests */
export const tokenStore = {
  get: () => sessionStorage.getItem('ag_token'),
  set: (t) => sessionStorage.setItem('ag_token', t),
  clear: () => sessionStorage.removeItem('ag_token'),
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
    if (data.token) tokenStore.set(data.token);

    return data;
  },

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

  logout: async () => {
    await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
    });
    tokenStore.clear();
  },
};
