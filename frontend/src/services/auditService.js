import { apiRequest } from './apiClient';
export const auditService = { list: (params = {}) => apiRequest(`/farm/admin/audit-logs?${new URLSearchParams(params)}`, { credentials: 'include' }), get: (id) => apiRequest(`/farm/admin/audit-logs/${id}`, { credentials: 'include' }) };
