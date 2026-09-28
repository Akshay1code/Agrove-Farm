import { apiRequest, downloadFile } from './apiClient';

export const taskService = {
  getTasks: () => apiRequest('/farm/tasks', {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),

  exportActivitiesCsv: () =>
    downloadFile('/farm/tasks/export/csv', `agrove-activities-${Date.now()}.csv`),
};
