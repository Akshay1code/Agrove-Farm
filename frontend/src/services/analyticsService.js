import { apiRequest } from './apiClient';

export const analyticsService = {
  cropByArea: (farmId, unit) => {
    const params = new URLSearchParams();
    if (farmId) params.set('farmId', farmId);
    if (unit) params.set('unit', unit);
    const qs = params.toString();
    return apiRequest(`/farm/analytics/crop-by-area${qs ? `?${qs}` : ''}`, {
      method: 'GET',
      credentials: 'include',
      suppressGlobalError: true,
    });
  },
};
