import { apiRequest, downloadFile } from './apiClient';
import { getSelectedFarmId } from './farmContext';

export const taskService = {
  getTasks: (limit) => apiRequest(`/farm/tasks?${new URLSearchParams({ ...(limit ? { limit } : {}), farmId: getSelectedFarmId() })}`, {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),

  createTask: (payload) => apiRequest('/farm/tasks', { method: 'POST', credentials: 'include', body: JSON.stringify({ ...payload, farmId: getSelectedFarmId() }) }),
  updateTask: (id, payload) => apiRequest(`/farm/tasks/${id}`, { method: 'PUT', credentials: 'include', body: JSON.stringify({ ...payload, farmId: getSelectedFarmId() }) }),
  deleteTask: (id) => apiRequest(`/farm/tasks/${id}`, { method: 'DELETE', credentials: 'include' }),

  exportActivitiesCsv: () =>
    downloadFile('/farm/tasks/export/csv', `agrove-activities-${Date.now()}.csv`),
};
