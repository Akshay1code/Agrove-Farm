import { apiRequest } from './apiClient';

export const advisoryService = {
  forMyFields: () => apiRequest('/farm/advisory/for-my-fields', { method: 'GET', credentials: 'include', suppressGlobalError: true }),
  getAdvisory: async (crop, soil, stage) => {
    const params = new URLSearchParams();
    if (crop) params.append('crop', crop);
    if (soil) params.append('soil', soil);
    if (stage) params.append('stage', stage);

    const query = params.toString();
    const url = `/farm/advisory${query ? `?${query}` : ''}`;

    return apiRequest(url, {
      method: 'GET',
      credentials: 'include',
      suppressGlobalError: true,
    }).then((data) => data.result);
  },

  getMetadata: async () => {
    return apiRequest('/farm/advisory/meta', {
      method: 'GET',
      credentials: 'include',
      suppressGlobalError: true,
    }).then((data) => data.result);
  },
};
