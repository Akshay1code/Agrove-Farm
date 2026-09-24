import { apiRequest } from './apiClient';

export const taskService = {
  getTasks: () => apiRequest('/farm/tasks', {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),
};
