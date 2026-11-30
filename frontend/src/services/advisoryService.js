import { apiRequest } from './apiClient';
import { getSelectedFarmId } from './farmContext';

export const advisoryService = {
  forMyFields: () => { const farmId = getSelectedFarmId(); return apiRequest(`/farm/advisory/for-my-fields${farmId ? `?farmId=${encodeURIComponent(farmId)}` : ''}`, { method: 'GET', credentials: 'include', suppressGlobalError: true }); },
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
