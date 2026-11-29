import { apiRequest } from './apiClient';
const base = '/farm/advisory/admin';
export const adminAdvisoryService = {
  stats: () => apiRequest('/farm/analytics/admin/stats', { credentials: 'include' }),
  auditLogs: (params = {}) => apiRequest(`/farm/admin/audit-logs?${new URLSearchParams(params)}`, { credentials: 'include' }),
  list: () => apiRequest(base, { credentials: 'include' }),
  create: (data) => apiRequest(base, { method: 'POST', credentials: 'include', body: JSON.stringify(data) }),
  update: (id, data) => apiRequest(`${base}/${id}`, { method: 'PUT', credentials: 'include', body: JSON.stringify(data) }),
  updateStatus: (id, status) => apiRequest(`${base}/${id}/status`, { method: 'PATCH', credentials: 'include', body: JSON.stringify({ status }) }),
  remove: (id) => apiRequest(`${base}/${id}`, { method: 'DELETE', credentials: 'include' }),
  import: (items) => apiRequest(`${base}/import`, { method: 'POST', credentials: 'include', body: JSON.stringify(items) }),
};
