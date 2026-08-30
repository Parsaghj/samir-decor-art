import { t } from '../i18n/index.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const apiService = {
  async createServiceRequest(data) {
    try {
      // Create FormData object
      const formData = new FormData();
      
      // Add form fields
      formData.append('first_name', data.firstName);
      formData.append('last_name', data.lastName);
      formData.append('phone', data.phone);
      formData.append('city', data.city);
      formData.append('area', data.area);
      formData.append('project_address', data.projectAddress);
      formData.append('project_location', data.projectLocation);
      formData.append('project_description', data.projectDescription);
      
      // Add image if provided
      if (data.projectImage) {
        formData.append('image', data.projectImage);
      }
      
      const response = await fetch(`${API_BASE_URL}/api/service-requests`, {
        method: 'POST',
        body: formData,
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
