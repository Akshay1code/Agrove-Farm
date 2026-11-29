import { apiRequest, downloadFile } from './apiClient';

export const taskService = {
  getTasks: (limit) => apiRequest(`/farm/tasks${limit ? `?limit=${limit}` : ''}`, {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),

  createTask: (payload) => apiRequest('/farm/tasks', { method: 'POST', credentials: 'include', body: JSON.stringify(payload) }),
  updateTask: (id, payload) => apiRequest(`/farm/tasks/${id}`, { method: 'PUT', credentials: 'include', body: JSON.stringify(payload) }),
  deleteTask: (id) => apiRequest(`/farm/tasks/${id}`, { method: 'DELETE', credentials: 'include' }),

  exportActivitiesCsv: () =>
    downloadFile('/farm/tasks/export/csv', `agrove-activities-${Date.now()}.csv`),
};
