import { apiRequest } from './apiClient';
const base = '/farm/advisory/admin';
export const adminAdvisoryService = {
  list: () => apiRequest(base, { credentials: 'include' }),
  updateStatus: (id, status) => apiRequest(`${base}/${id}/status`, { method: 'PATCH', credentials: 'include', body: JSON.stringify({ status }) }),
  remove: (id) => apiRequest(`${base}/${id}`, { method: 'DELETE', credentials: 'include' }),
  import: (items) => apiRequest(`${base}/import`, { method: 'POST', credentials: 'include', body: JSON.stringify(items) }),
};
