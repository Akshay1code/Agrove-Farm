import { apiRequest } from './apiClient';

export const unitService = {
  getUnits: (category) => apiRequest(`/farm/units${category ? `?category=${encodeURIComponent(category)}` : ''}`, {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),
};
