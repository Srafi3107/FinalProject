import React, { useState } from 'react';
import { DHAKA_AREAS } from '../../constants/areas';
import listingService from '../../services/listingService';
import Button from '../common/Button';
import Input from '../common/Input';

const AddListingForm = ({ onAddListing, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    area: 'Mirpur',
    address: '',
    rent: '',
    serviceCharge: '',
    bedrooms: 2,
    bathrooms: 2,
    size: 1000,
    furnished: 'Semi-Furnished',
    hasWifi: true,
    hasGas: true,
    hasLift: false,
    hasGenerator: false,
    tenantType: ['bachelor', 'student'],
    genderAllowed: 'any',
    description: ''
  });

  const [imageUrls, setImageUrls] = useState(['/images/listings/uttara_buildings.jpg']);
  const [selectedFiles, setSelectedFiles] = useState([]); // { file, preview }
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleTenantTypeToggle = (type) => {
    setFormData((prev) => {
      const exists = prev.tenantType.includes(type);
      const updated = exists
        ? prev.tenantType.filter((t) => t !== type)
        : [...prev.tenantType, type];
      return { ...prev, tenantType: updated };
    });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const entries = files.slice(0, Math.max(0, 5 - selectedFiles.length)).map((file) => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setSelectedFiles((prev) => [...prev, ...entries]);
    e.target.value = '';
  };

  const handleAddImageUrl = (e) => {
    e.preventDefault();
    if (!imageUrlInput.trim()) return;
    setImageUrls((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput('');
  };

  const handleRemoveUrl = (idx) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleRemoveFile = (idx) => {
    setSelectedFiles((prev) => {
      const target = prev[idx];
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const validate = () => {
    const errs = {};
    if (!formData.title.trim() || formData.title.trim().length < 5) {
      errs.title = 'Title must be at least 5 characters.';
    }
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      errs.address = 'Address must be at least 5 characters.';
    }
    if (!formData.rent || Number(formData.rent) < 1000) {
      errs.rent = 'Rent must be at least ৳1,000.';
    }
    if (!formData.size || Number(formData.size) < 50) {
      errs.size = 'Size must be at least 50 sqft.';
    }
    if (formData.tenantType.length === 0) {
      errs.tenantType = 'Select at least one tenant type.';
    }
    if (imageUrls.length === 0 && selectedFiles.length === 0) {
      errs.images = 'Add at least one photo or image URL.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('title', formData.title.trim());
      fd.append('area', formData.area);
      fd.append('address', formData.address.trim());
      fd.append('rent', String(Number(formData.rent)));
      fd.append('serviceCharge', String(Number(formData.serviceCharge || 0)));
      fd.append('bedrooms', String(Number(formData.bedrooms)));
      fd.append('bathrooms', String(Number(formData.bathrooms)));
      fd.append('sizeSqft', String(Number(formData.size)));
      fd.append('furnished', formData.furnished);
      fd.append('hasWifi', String(formData.hasWifi));
      fd.append('hasGas', String(formData.hasGas));
      fd.append('hasLift', String(formData.hasLift));
      fd.append('hasGenerator', String(formData.hasGenerator));
      fd.append('tenantType', JSON.stringify(formData.tenantType));
      fd.append('genderAllowed', formData.genderAllowed);
      fd.append('description', formData.description.trim());
      if (imageUrls.length > 0) {
        fd.append('imageUrls', JSON.stringify(imageUrls));
      }
      selectedFiles.forEach((entry) => {
        fd.append('photos', entry.file);
      });

      const res = await listingService.createListing(fd);
      if (res.data?.success && res.data.listing) {
        selectedFiles.forEach((entry) => URL.revokeObjectURL(entry.preview));
        onAddListing(res.data.listing);
      } else {
        setSubmitError(res.data?.message || 'Could not publish listing.');
      }
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to publish listing.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card dashboard-card">
      <div className="card-header-row">
        <div>
          <h2 className="card-title">Add New Property Listing</h2>
          <p className="card-desc">
            Post an apartment, sublet room, or student flat for rent.
          </p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
          Close
        </button>
      </div>

      {submitError && (
        <div style={{ padding: '0.7rem 1rem', borderRadius: '6px', marginBottom: '1rem', background: '#fee2e2', color: '#b91c1c', fontSize: '0.875rem' }}>
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="dashboard-form" noValidate>
        <Input
          label="Listing Title"
          name="title"
          placeholder="e.g. Sunny 3-Bed Flat near Mirpur-12 Metro Station"
          value={formData.title}
          onChange={handleInputChange}
          error={errors.title}
          required
        />

        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label">
              Area <span className="input-required-star">*</span>
            </label>
            <select
              name="area"
              value={formData.area}
              onChange={handleInputChange}
              className="form-select"
            >
              {DHAKA_AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <Input
            label="Street / Block Address"
            name="address"
            placeholder="e.g. Block-C, Road 4, House 12"
            value={formData.address}
            onChange={handleInputChange}
            error={errors.address}
            required
          />
        </div>

        <div className="form-row-2">
          <Input
            label="Monthly Rent (BDT)"
            name="rent"
            type="number"
            placeholder="e.g. 20000"
            value={formData.rent}
            onChange={handleInputChange}
            error={errors.rent}
            required
          />

          <Input
            label="Service Charge (BDT / month)"
            name="serviceCharge"
            type="number"
            placeholder="e.g. 3000"
            value={formData.serviceCharge}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-row-4">
          <div className="form-group">
            <label className="form-label">Bedrooms</label>
            <select name="bedrooms" value={formData.bedrooms} onChange={handleInputChange} className="form-select">
              <option value="1">1 Bed (Sublet)</option>
              <option value="2">2 Beds</option>
              <option value="3">3 Beds</option>
              <option value="4">4+ Beds</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Bathrooms</label>
            <select name="bathrooms" value={formData.bathrooms} onChange={handleInputChange} className="form-select">
              <option value="1">1 Bath</option>
              <option value="2">2 Baths</option>
              <option value="3">3 Baths</option>
              <option value="4">4 Baths</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Size (sqft)</label>
            <input type="number" name="size" value={formData.size} onChange={handleInputChange} className="form-input" placeholder="e.g. 1100" />
            {errors.size && <span className="field-error-text">{errors.size}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Furnishing</label>
            <select name="furnished" value={formData.furnished} onChange={handleInputChange} className="form-select">
              <option value="Furnished">Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Available Facilities</label>
          <div className="checkbox-pills-row">
            <label className={`checkbox-pill ${formData.hasWifi ? 'checked' : ''}`}>
              <input type="checkbox" name="hasWifi" checked={formData.hasWifi} onChange={handleInputChange} />
              <span>WiFi Internet</span>
            </label>
            <label className={`checkbox-pill ${formData.hasGas ? 'checked' : ''}`}>
              <input type="checkbox" name="hasGas" checked={formData.hasGas} onChange={handleInputChange} />
              <span>Gas Supply</span>
            </label>
            <label className={`checkbox-pill ${formData.hasLift ? 'checked' : ''}`}>
              <input type="checkbox" name="hasLift" checked={formData.hasLift} onChange={handleInputChange} />
              <span>Lift / Elevator</span>
            </label>
            <label className={`checkbox-pill ${formData.hasGenerator ? 'checked' : ''}`}>
              <input type="checkbox" name="hasGenerator" checked={formData.hasGenerator} onChange={handleInputChange} />
              <span>Generator Backup</span>
            </label>
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label className="form-label">
              Allowed Tenant Categories <span className="input-required-star">*</span>
            </label>
            <div className="checkbox-pills-row">
              {['bachelor', 'family', 'student', 'job_holder'].map((type) => {
                const checked = formData.tenantType.includes(type);
                return (
                  <label key={type} className={`checkbox-pill ${checked ? 'checked' : ''}`}>
                    <input type="checkbox" checked={checked} onChange={() => handleTenantTypeToggle(type)} />
                    <span>{type === 'job_holder' ? 'Job Holder' : type.charAt(0).toUpperCase() + type.slice(1)}</span>
                  </label>
                );
              })}
            </div>
            {errors.tenantType && <span className="field-error-text">{errors.tenantType}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Gender Restriction</label>
            <select name="genderAllowed" value={formData.genderAllowed} onChange={handleInputChange} className="form-select">
              <option value="any">Any (Family / Male / Female)</option>
              <option value="male">Male Only</option>
              <option value="female">Female Only</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Property Photos <span className="input-required-star">*</span>
          </label>
          <div className="image-uploader-box">
            <div className="upload-options-row">
              <label className="file-upload-btn btn btn-outline btn-sm">
                Upload from Device (max 5)
                <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>

              <div className="url-add-box">
                <input
                  type="text"
                  placeholder="Or paste image URL..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="url-input"
                />
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddImageUrl}>
                  Add URL
                </button>
              </div>
            </div>

            <div className="image-previews-grid">
              {selectedFiles.map((entry, idx) => (
                <div key={`file-${idx}`} className="preview-thumb-card">
                  <img src={entry.preview} alt={`Upload ${idx + 1}`} />
                  <button type="button" className="remove-img-btn" onClick={() => handleRemoveFile(idx)}>✕</button>
                </div>
              ))}
              {imageUrls.map((imgSrc, idx) => (
                <div key={`url-${idx}`} className="preview-thumb-card">
                  <img src={imgSrc} alt={`Property ${idx + 1}`} />
                  {selectedFiles.length === 0 && idx === 0 && <span className="cover-badge">Cover</span>}
                  <button type="button" className="remove-img-btn" onClick={() => handleRemoveUrl(idx)}>✕</button>
                </div>
              ))}
            </div>
            {errors.images && <span className="field-error-text">{errors.images}</span>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description &amp; House Rules</label>
          <textarea
            name="description"
            rows="4"
            className="form-textarea"
            placeholder="Describe room layout, nearby landmarks, utilities, and deposit terms..."
            value={formData.description}
            onChange={handleInputChange}
          ></textarea>
        </div>

        <div className="form-actions-row">
          <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
            Publish Property Listing
          </Button>
          <Button type="button" variant="ghost" size="lg" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddListingForm;
