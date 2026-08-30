import React, { useState, useEffect } from 'react';
import { t } from '../i18n';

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
        setFormData(prev => ({
          ...prev,
          projectImage: null
        }));
        return;
      }
      
      setImageError('');
      setFormData(prev => ({
        ...prev,
        projectImage: file
      }));
    } else {
      // User cleared the file input
      setFormData(prev => ({
        ...prev,
        projectImage: null
      }));
      setImageError('');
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
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = t('serviceRequest.validation.invalidPhone');
    }
    
    if (!formData.city.trim()) {
      newErrors.city = t('serviceRequest.validation.cityRequired');
    }
    
    if (!formData.area) {
      newErrors.area = t('serviceRequest.validation.areaRequired');
    } else if (isNaN(formData.area) || formData.area < 0) {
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
      // Create FormData object
      const formDataToSend = new FormData();
      
      // Add form fields
      formDataToSend.append('first_name', formData.firstName);
      formDataToSend.append('last_name', formData.lastName);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('city', formData.city);
      formDataToSend.append('area', formData.area);
      formDataToSend.append('project_address', formData.projectAddress);
      formDataToSend.append('project_location', formData.projectLocation);
      formDataToSend.append('project_description', formData.projectDescription);
      
      // Add image if provided
      if (formData.projectImage) {
        formDataToSend.append('image', formData.projectImage);
      }
      
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/service-requests`, {
        method: 'POST',
        body: formDataToSend,
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setSubmitSuccess(true);
        // Reset form after successful submission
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
        // Reset file input
        const fileInput = document.getElementById('projectImage');
        if (fileInput) {
          fileInput.value = '';
        }
      } else {
        setSubmitError(result.detail || t('serviceRequest.submitError'));
      }
    } catch (error) {
      setSubmitError(t('serviceRequest.networkError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isModalOpen]);

  return (
    <section className="service-cta">
      <div className="container">
        <div className="cta-content">
          <h2>{t('serviceRequest.title')}</h2>
          <p>{t('serviceRequest.description')}</p>
          <button className="btn-primary" onClick={openModal}>
            {t('serviceRequest.openForm')}
          </button>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{t('serviceRequest.modalTitle')}</h3>
                <button className="modal-close" onClick={closeModal}>&times;</button>
              </div>
              
              {submitSuccess ? (
                <div className="modal-success">
                  <p>{t('serviceRequest.successMessage')}</p>
                  <button className="btn-secondary" onClick={closeModal}>
                    {t('serviceRequest.close')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="service-request-form">
                  <div className="form-group">
                    <label htmlFor="firstName">{t('serviceRequest.firstName')}</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={errors.firstName ? 'error' : ''}
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">{t('serviceRequest.lastName')}</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={errors.lastName ? 'error' : ''}
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">{t('serviceRequest.phone')}</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="city">{t('serviceRequest.city')}</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={errors.city ? 'error' : ''}
                    />
                    {errors.city && <span className="error-message">{errors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="area">{t('serviceRequest.area')}</label>
                    <input
                      type="number"
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      className={errors.area ? 'error' : ''}
                    />
                    {errors.area && <span className="error-message">{errors.area}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectAddress">{t('serviceRequest.projectAddress')}</label>
                    <input
                      type="text"
                      id="projectAddress"
                      name="projectAddress"
                      value={formData.projectAddress}
                      onChange={handleInputChange}
                      className={errors.projectAddress ? 'error' : ''}
                    />
                    {errors.projectAddress && <span className="error-message">{errors.projectAddress}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectLocation">{t('serviceRequest.projectLocation')}</label>
                    <input
                      type="text"
                      id="projectLocation"
                      name="projectLocation"
                      value={formData.projectLocation}
                      onChange={handleInputChange}
                      className={errors.projectLocation ? 'error' : ''}
                    />
                    {errors.projectLocation && <span className="error-message">{errors.projectLocation}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectDescription">{t('serviceRequest.projectDescription')}</label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      value={formData.projectDescription}
                      onChange={handleInputChange}
                      rows="4"
                      className={errors.projectDescription ? 'error' : ''}
                    />
                    {errors.projectDescription && <span className="error-message">{errors.projectDescription}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectImage">{t('serviceRequest.projectImage')}</label>
                    <input
                      type="file"
                      id="projectImage"
                      name="projectImage"
                      accept="image/jpeg, image/png, image/webp"
                      onChange={handleImageChange}
                    />
                    {imageError && <span className="error-message">{imageError}</span>}
                    {formData.projectImage && (
                      <div className="image-preview">
                        <button type="button" onClick={clearImage}>{t('serviceRequest.clearImage')}</button>
                      </div>
                    )}
                  </div>

                  {submitError && <div className="error-message">{submitError}</div>}

                  <div className="form-actions">
                    <button 
                      type="button" 
                      className="btn-secondary"
                      onClick={closeModal}
                    >
                      {t('serviceRequest.cancel')}
                    </button>
                    <button 
                      type="submit" 
                      className="btn-primary"
                      disabled={isLoading}
                    >
                      {isLoading ? t('serviceRequest.submitting') : t('serviceRequest.submit')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceCTA;
