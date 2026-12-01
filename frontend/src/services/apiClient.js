import { authState } from '../stores/authStore.js';

const runtimeEnv = import.meta.env || {};
export const API_BASE_URL = runtimeEnv.VITE_API_BASE_URL || (runtimeEnv.DEV ? '' : 'https://agrove-farm.onrender.com');
export const resolveApiUrl = (url) => /^https?:\/\//i.test(url) ? url : `${API_BASE_URL}${url}`;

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

let refreshPromise = null;

const refreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = fetch(resolveApiUrl('/farm/auth/refresh'), { method: 'GET', credentials: 'include' })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.token) throw new ApiError(data.message || data.msg || 'Session expired', response.status || 401);
        authState.setToken(data.token);
        return data.token;
      })
      .finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
};

export async function apiRequest(url, options = {}, canRefresh = true) {
  const { suppressGlobalError = false, ...requestOptions } = options;
  const isFormData = typeof FormData !== 'undefined' && requestOptions.body instanceof FormData;
  const response = await fetch(resolveApiUrl(url), {
    ...requestOptions,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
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

  if (!response.ok && response.status === 401 && canRefresh && !url.endsWith('/refresh') && !isFormData) {
    try {
      await refreshAccessToken();
      return apiRequest(url, options, false);
    } catch {
      authState.clearToken();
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
// Generic file-download helper. Unlike apiRequest, this doesn't parse the
// response as JSON - it streams the response as a blob and triggers a
// browser download. Any export feature (activities, yield, anything else)
// can reuse this with its own url/filename - it never needs to change.
export async function downloadFile(url, filename) {
  const response = await fetch(resolveApiUrl(url), {
    method: 'GET',
    credentials: 'include',
    headers: authState.getToken() ? { Authorization: `Bearer ${authState.getToken()}` } : {},
  });

  if (!response.ok) {
    throw new ApiError('Failed to download file', response.status);
  }

  const blob = await response.blob();
  const downloadUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(downloadUrl);
}
