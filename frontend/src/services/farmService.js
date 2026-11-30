import { authHeaders, authService } from './authService';
import { apiRequest, downloadFile } from './apiClient';
import { getSelectedFarmId } from './farmContext';

const API_BASE_URL = '/farm/details';

export const farmService = {
  uploadPhoto: async (file, module = 'farms') => { try { await authService.refresh(); } catch { /* current token may still be valid */ } const form = new FormData(); form.append('image', file); form.append('module', module); const token = authHeaders(); return apiRequest('/farm/uploads/image', { method: 'POST', headers: token.Authorization ? { Authorization: token.Authorization } : {}, credentials: 'include', body: form }); },
  /**
   * GET /farm/details/get
   * Returns { status, hasFarm, result: { farmName, fields: [...] } }
   */
  getFarm: async (requestOptions = {}) => {
    const farmId = getSelectedFarmId();
    return apiRequest(`${API_BASE_URL}/get${farmId ? `?farmId=${encodeURIComponent(farmId)}` : ''}`, {
      method: 'GET',
      headers: authHeaders(),
      credentials: 'include',
      ...requestOptions,
    });
  },

  getFarms: () => apiRequest(`${API_BASE_URL}/list`, { method: 'GET', headers: authHeaders(), credentials: 'include' }),
  listFarms: () => apiRequest(`${API_BASE_URL}/list`, { method: 'GET', headers: authHeaders(), credentials: 'include' }),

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

  addFarm: (payload) => apiRequest(`${API_BASE_URL}/setup`, { method: 'POST', headers: authHeaders(), credentials: 'include', body: JSON.stringify(payload) }),

  /**
   * POST /farm/details/add-field
   * Body: { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage }
   */
  addField: async (fieldPayload) => {
    return apiRequest(`${API_BASE_URL}/add-field`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify({ ...fieldPayload, farmId: getSelectedFarmId() }),
    });
  },
  deleteFarm: () => apiRequest(`${API_BASE_URL}/delete?farmId=${encodeURIComponent(getSelectedFarmId())}`, { method: 'DELETE', credentials: 'include' }),
  updateFarm: (payload) => apiRequest(`${API_BASE_URL}/update`, { method: 'PUT', credentials: 'include', body: JSON.stringify({ ...payload, farmId: getSelectedFarmId() }) }),
  updateField: (fieldId, payload) => apiRequest(`${API_BASE_URL}/field/${fieldId}`, { method: 'PUT', credentials: 'include', body: JSON.stringify({ ...payload, farmId: getSelectedFarmId() }) }),
  deleteField: (fieldId) => apiRequest(`${API_BASE_URL}/field/${fieldId}?farmId=${encodeURIComponent(getSelectedFarmId())}`, { method: 'DELETE', credentials: 'include' }),
  exportFieldsCsv: () => downloadFile('/farm/details/export/csv', `agrove-fields-${Date.now()}.csv`),
};
