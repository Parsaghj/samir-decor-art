import React, { useState } from 'react';
import { t } from '../i18n/index.js';
import { apiService } from '../services/api.js';

const ServiceCTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    city: '',
    area: '',
    projectAddress: '',
    projectLocation: '',
    projectDescription: '',
    projectImage: null
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [imageError, setImageError] = useState('');

  const openModal = () => {
    setIsModalOpen(true);
    setSubmitSuccess(false);
    setSubmitError('');
    setImageError('');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      city: '',
      area: '',
      projectAddress: '',
      projectLocation: '',
      projectDescription: '',
      projectImage: null
    });
    setErrors({});
    setIsLoading(false);
    setSubmitSuccess(false);
    setSubmitError('');
    setImageError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateImage = (file) => {
    // Check file size
    if (file.size > 10 * 1024 * 1024) { // 10 MB
      return t('serviceRequest.imageTooLarge');
    }

    // Check file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return t('serviceRequest.invalidImageType');
    }

    return null;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const error = validateImage(file);
      if (error) {
        setImageError(error);
        return;
      }
      
      setImageError('');
      setFormData(prev => ({
        ...prev,
        projectImage: file
      }));
    }
  };

  const clearImage = () => {
    setFormData(prev => ({
      ...prev,
      projectImage: null
    }));
    // Reset file input
    const fileInput = document.getElementById('projectImage');
    if (fileInput) {
      fileInput.value = '';
    }
    setImageError('');
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = t('serviceRequest.validation.firstNameRequired');
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = t('serviceRequest.validation.lastNameRequired');
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = t('serviceRequest.validation.phoneRequired');
    } else if (!/^[0-9\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = t('serviceRequest.validation.invalidPhone');
    }
    
    if (!formData.city.trim()) {
      newErrors.city = t('serviceRequest.validation.cityRequired');
    }
    
    if (!formData.area) {
      newErrors.area = t('serviceRequest.validation.areaRequired');
    } else if (isNaN(formData.area) || formData.area <= 0) {
      newErrors.area = t('serviceRequest.validation.invalidArea');
    }
    
    if (!formData.projectAddress.trim()) {
      newErrors.projectAddress = t('serviceRequest.validation.addressRequired');
    }
    
    if (!formData.projectLocation.trim()) {
      newErrors.projectLocation = t('serviceRequest.validation.locationRequired');
    }
    
    if (!formData.projectDescription.trim()) {
      newErrors.projectDescription = t('serviceRequest.validation.descriptionRequired');
    } else if (formData.projectDescription.trim().length < 10) {
      newErrors.projectDescription = t('serviceRequest.validation.descriptionTooShort');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setSubmitError('');
    
    try {
      const requestData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        area: parseInt(formData.area),
        projectAddress: formData.projectAddress.trim(),
        projectLocation: formData.projectLocation.trim(),
        projectDescription: formData.projectDescription.trim(),
        projectImage: formData.projectImage
      };
      
      await apiService.createServiceRequest(requestData);
      setSubmitSuccess(true);
    } catch (error) {
      setSubmitError(error.message || t('serviceRequest.generalError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  };

  React.useEffect(() => {
    if (isModalOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isModalOpen]);

  if (!isModalOpen) {
    return (
      <section className="service-cta" id="request-service">
        <div className="container">
          <h2>{t('serviceCTA.title')}</h2>
          <button 
            className="btn-primary" 
            onClick={openModal}
            aria-label={t('serviceRequest.openModal')}
          >
            {t('serviceCTA.title')}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{t('serviceRequest.title')}</h2>
          <button 
            className="modal-close-btn" 
            onClick={closeModal}
            aria-label={t('serviceRequest.closeModal')}
          >
            ×
          </button>
        </div>
        
        {submitSuccess ? (
          <div className="modal-success">
            <p>{t('serviceRequest.successMessage')}</p>
            <button 
              className="btn-primary" 
              onClick={closeModal}
              aria-label={t('serviceRequest.closeModal')}
            >
              {t('serviceRequest.closeModal')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="service-request-form">
            <div className="form-group">
              <label htmlFor="firstName">{t('serviceRequest.firstName')} *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? 'error' : ''}
                aria-invalid={!!errors.firstName}
                aria-describedby={errors.firstName ? "firstName-error" : undefined}
              />
              {errors.firstName && <span id="firstName-error" className="error-message">{errors.firstName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">{t('serviceRequest.lastName')} *</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? 'error' : ''}
                aria-invalid={!!errors.lastName}
                aria-describedby={errors.lastName ? "lastName-error" : undefined}
              />
              {errors.lastName && <span id="lastName-error" className="error-message">{errors.lastName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">{t('serviceRequest.phone')} *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? 'error' : ''}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && <span id="phone-error" className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="city">{t('serviceRequest.city')} *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className={errors.city ? 'error' : ''}
                aria-invalid={!!errors.city}
                aria-describedby={errors.city ? "city-error" : undefined}
              />
              {errors.city && <span id="city-error" className="error-message">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="area">{t('serviceRequest.area')} *</label>
              <input
                type="number"
                id="area"
                name="area"
                value={formData.area}
                onChange={handleInputChange}
                className={errors.area ? 'error' : ''}
                aria-invalid={!!errors.area}
                aria-describedby={errors.area ? "area-error" : undefined}
              />
              {errors.area && <span id="area-error" className="error-message">{errors.area}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="projectAddress">{t('serviceRequest.projectAddress')} *</label>
              <input
                type="text"
                id="projectAddress"
                name="projectAddress"
                value={formData.projectAddress}
                onChange={handleInputChange}
                className={errors.projectAddress ? 'error' : ''}
                aria-invalid={!!errors.projectAddress}
                aria-describedby={errors.projectAddress ? "address-error" : undefined}
              />
              {errors.projectAddress && <span id="address-error" className="error-message">{errors.projectAddress}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="projectLocation">{t('serviceRequest.projectLocation')} *</label>
              <input
                type="text"
                id="projectLocation"
                name="projectLocation"
                value={formData.projectLocation}
                onChange={handleInputChange}
                className={errors.projectLocation ? 'error' : ''}
                aria-invalid={!!errors.projectLocation}
                aria-describedby={errors.projectLocation ? "location-error" : undefined}
              />
              {errors.projectLocation && <span id="location-error" className="error-message">{errors.projectLocation}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="projectDescription">{t('serviceRequest.projectDescription')} *</label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                value={formData.projectDescription}
                onChange={handleInputChange}
                rows="4"
                className={errors.projectDescription ? 'error' : ''}
                aria-invalid={!!errors.projectDescription}
                aria-describedby={errors.projectDescription ? "description-error" : undefined}
              />
              {errors.projectDescription && <span id="description-error" className="error-message">{errors.projectDescription}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="projectImage">{t('serviceRequest.projectImage')}</label>
              <div className="image-upload-container">
                <input
                  type="file"
                  id="projectImage"
                  name="projectImage"
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleImageChange}
                  className="image-input"
                />
                {formData.projectImage && (
                  <div className="selected-image-info">
                    <span>{t('serviceRequest.selectedImage')}: {formData.projectImage.name}</span>
                    <button 
                      type="button" 
                      onClick={clearImage}
                      className="clear-image-btn"
                      aria-label={t('serviceRequest.clearImage')}
                    >
                      {t('serviceRequest.clearImage')}
                    </button>
                  </div>
                )}
                {imageError && <div className="error-message">{imageError}</div>}
              </div>
            </div>

            {submitError && <div className="error-message">{submitError}</div>}

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-secondary"
                onClick={closeModal}
                aria-label={t('serviceRequest.cancel')}
              >
                {t('serviceRequest.cancel')}
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isLoading}
                aria-label={t('serviceRequest.submit')}
              >
                {isLoading ? t('serviceRequest.submitting') : t('serviceRequest.submit')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ServiceCTA;
