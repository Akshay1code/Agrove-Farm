import { apiRequest, downloadFile } from './apiClient';

export const taskService = {
  getTasks: () => apiRequest('/farm/tasks', {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),

  setDashboardLimit: (limit) =>
    apiRequest('/farm/tasks/dashboard-limit', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: Number(limit) }),
      credentials: 'include',
    }),

  exportActivitiesCsv: () =>
    downloadFile('/farm/tasks/export/csv', `agrove-activities-${Date.now()}.csv`),
};
