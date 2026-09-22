import { authHeaders } from './authService';

const API_BASE_URL = 'http://localhost:3000/farm/details';

export const farmService = {
  /**
   * GET /farm/details/get
   * Returns { status, hasFarm, result: { farmName, fields: [...] } }
   */
  getFarm: async () => {
    const response = await fetch(`${API_BASE_URL}/get`, {
      method: 'GET',
      headers: authHeaders(),
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.msg || 'Failed to fetch farm data');
    }

    return data;
  },

  /**
   * POST /farm/details/setup
   * Body: { farmName, fields: [{fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage}] }
   */
  setupFarm: async (payload) => {
    const response = await fetch(`${API_BASE_URL}/setup`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.msg || 'Failed to set up farm');
    }

    return data;
  },

  /**
   * POST /farm/details/add-field
   * Body: { fieldName, fieldArea, areaUnit, mainCrops, soilType, waterAvailability, plantingDate, currentCropStage }
   */
  addField: async (fieldPayload) => {
    const response = await fetch(`${API_BASE_URL}/add-field`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify(fieldPayload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.msg || 'Failed to add field');
    }

    return data;
  },
};
