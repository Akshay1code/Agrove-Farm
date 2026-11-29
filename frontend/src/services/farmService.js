import { authHeaders } from './authService';
import { apiRequest, downloadFile } from './apiClient';

const API_BASE_URL = '/farm/details';

export const farmService = {
  /**
   * GET /farm/details/get
   * Returns { status, hasFarm, result: { farmName, fields: [...] } }
   */
  getFarm: async (requestOptions = {}) => {
    return apiRequest(`${API_BASE_URL}/get`, {
      method: 'GET',
      headers: authHeaders(),
      credentials: 'include',
      ...requestOptions,
    });
  },

  /**
   * POST /farm/details/setup
   * Body: { farmName, fields: [{fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage}] }
   */
  setupFarm: async (payload) => {
    return apiRequest(`${API_BASE_URL}/setup`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify(payload),
    });
  },

  /**
   * POST /farm/details/add-field
   * Body: { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage }
   */
  addField: async (fieldPayload) => {
    return apiRequest(`${API_BASE_URL}/add-field`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify(fieldPayload),
    });
  },
  updateField: (fieldId, payload) => apiRequest(`${API_BASE_URL}/field/${fieldId}`, { method: 'PUT', credentials: 'include', body: JSON.stringify(payload) }),
  deleteField: (fieldId) => apiRequest(`${API_BASE_URL}/field/${fieldId}`, { method: 'DELETE', credentials: 'include' }),
  exportFieldsCsv: () => downloadFile('/farm/details/export/csv', `agrove-fields-${Date.now()}.csv`),
};
