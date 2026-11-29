import { apiRequest } from './apiClient';

export const analyticsService = {
  cropByArea: () => apiRequest('/farm/analytics/crop-by-area', {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),
};
