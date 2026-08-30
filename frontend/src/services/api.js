import { t } from '../i18n/index.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const apiService = {
  async createServiceRequest(data) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/service-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        if (response.status === 422) {
          const errorData = await response.json();
          throw new Error(errorData.detail || t('serviceRequest.validationError'));
        }
        throw new Error(t('serviceRequest.generalError'));
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }
};
