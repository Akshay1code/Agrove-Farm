import { apiRequest } from './apiClient';

export const analyticsService = {
  cropByArea: (farmId) => apiRequest(`/farm/analytics/crop-by-area${farmId ? `?farmId=${encodeURIComponent(farmId)}` : ''}`, {
    method: 'GET',
    credentials: 'include',
    suppressGlobalError: true,
  }),
};
