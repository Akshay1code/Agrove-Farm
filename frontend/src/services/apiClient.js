export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function errorPageForStatus(status) {
  if (status === 401 || status === 403) return 401;
  if (status === 404) return 404;
  return 500;
}

export async function apiRequest(url, options = {}, canRefresh = true) {
  const { suppressGlobalError = false, ...requestOptions } = options;
  const response = await fetch(url, {
    ...requestOptions,
    headers: {
      'Content-Type': 'application/json',
      ...(authState.getToken() ? { Authorization: `Bearer ${authState.getToken()}` } : {}),
      ...(requestOptions.headers || {}),
    },
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok && response.status === 401 && canRefresh && !url.endsWith('/refresh')) {
    const refreshResponse = await fetch('/farm/auth/refresh', {
      method: 'GET',
      credentials: 'include',
    });
    const refreshData = await refreshResponse.json().catch(() => ({}));

    if (refreshResponse.ok && refreshData.token) {
      authState.setToken(refreshData.token);
      return apiRequest(url, options, false);
    }
  }

  if (!response.ok) {
    const error = new ApiError(data.message || data.msg || 'Request failed', response.status);
    if (!suppressGlobalError) {
      window.dispatchEvent(new CustomEvent('agrove:api-error', { detail: error }));
    }
    throw error;
  }

  return data;
}
import { authState } from '../stores/authStore';
