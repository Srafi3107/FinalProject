import React, { useState } from 'react';
import { DHAKA_AREAS } from '../../constants/areas';
import listingService from '../../services/listingService';
import Button from '../common/Button';
import Input from '../common/Input';

const EditListingModal = ({ listing, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    ...listing,
    address: listing.address || '',
    tenantType: listing.tenantType || ['bachelor']
  });

  const [imageUrls, setImageUrls] = useState(listing.images || []);
  const [selectedFiles, setSelectedFiles] = useState([]);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    if (!formData.title.trim() || formData.title.trim().length < 5) {
      setErrors({ title: 'Title must be at least 5 characters.' });
      return;
    }
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      setErrors({ address: 'Address must be at least 5 characters.' });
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
      fd.append('sizeSqft', String(Number(formData.size || 500)));
      fd.append('furnished', formData.furnished || 'Unfurnished');
      fd.append('hasWifi', String(Boolean(formData.hasWifi)));
      fd.append('hasGas', String(Boolean(formData.hasGas)));
      fd.append('hasLift', String(Boolean(formData.hasLift)));
      fd.append('hasGenerator', String(Boolean(formData.hasGenerator)));
      fd.append('tenantType', JSON.stringify(formData.tenantType));
      fd.append('genderAllowed', formData.genderAllowed || 'any');
      fd.append('description', formData.description || '');
      fd.append('status', formData.isAvailable ? 'available' : 'rented');
      if (imageUrls.length > 0) {
        fd.append('imageUrls', JSON.stringify(imageUrls));
      }
      selectedFiles.forEach((entry) => {
        fd.append('photos', entry.file);
      });

      const res = await listingService.updateListing(listing.id, fd);
      if (res.data?.success && res.data.listing) {
        selectedFiles.forEach((entry) => URL.revokeObjectURL(entry.preview));
        onSave(res.data.listing);
        onClose();
      } else {
        setSubmitError(res.data?.message || 'Could not update listing.');
      }
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to update listing.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Edit Listing #{listing.id}</h2>
            <p className="modal-sub">Update property details, pricing, and availability.</p>
          </div>
          <button type="button" className="close-modal-btn" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body-scroll dashboard-form">
          {submitError && (
            <div style={{ padding: '0.6rem 0.9rem', borderRadius: '6px', background: '#fee2e2', color: '#b91c1c', fontSize: '0.875rem' }}>
              {submitError}
            </div>
          )}

          <Input label="Listing Title" name="title" value={formData.title} onChange={handleInputChange} error={errors.title} required />

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Area</label>
              <select name="area" value={formData.area} onChange={handleInputChange} className="form-select">
                {DHAKA_AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <Input label="Street / Block Address" name="address" value={formData.address} onChange={handleInputChange} error={errors.address} required />
          </div>

          <div className="form-row-2">
            <Input label="Monthly Rent (BDT)" name="rent" type="number" value={formData.rent} onChange={handleInputChange} required />
            <Input label="Size (sqft)" name="size" type="number" value={formData.size} onChange={handleInputChange} required />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label className="form-label">Bedrooms</label>
              <select name="bedrooms" value={formData.bedrooms} onChange={handleInputChange} className="form-select">
                <option value="1">1 Bed</option>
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
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="isAvailable"
                value={formData.isAvailable ? 'true' : 'false'}
                onChange={(e) => setFormData((prev) => ({ ...prev, isAvailable: e.target.value === 'true' }))}
                className="form-select"
              >
                <option value="true">Available</option>
                <option value="false">Rented Out</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Amenities</label>
            <div className="checkbox-pills-row">
              <label className={`checkbox-pill ${formData.hasWifi ? 'checked' : ''}`}>
                <input type="checkbox" name="hasWifi" checked={Boolean(formData.hasWifi)} onChange={handleInputChange} />
                <span>WiFi</span>
              </label>
              <label className={`checkbox-pill ${formData.hasGas ? 'checked' : ''}`}>
                <input type="checkbox" name="hasGas" checked={Boolean(formData.hasGas)} onChange={handleInputChange} />
                <span>Gas</span>
              </label>
              <label className={`checkbox-pill ${formData.hasLift ? 'checked' : ''}`}>
                <input type="checkbox" name="hasLift" checked={Boolean(formData.hasLift)} onChange={handleInputChange} />
                <span>Lift</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Photos</label>
            <div className="upload-options-row">
              <label className="file-upload-btn btn btn-outline btn-sm">
                Upload Photo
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
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddImageUrl}>Add</button>
              </div>
            </div>

            <div className="image-previews-grid" style={{ marginTop: '0.75rem' }}>
              {selectedFiles.map((entry, idx) => (
                <div key={`file-${idx}`} className="preview-thumb-card">
                  <img src={entry.preview} alt={`New upload ${idx + 1}`} />
                  <button type="button" className="remove-img-btn" onClick={() => handleRemoveFile(idx)}>✕</button>
                </div>
              ))}
              {imageUrls.map((imgSrc, idx) => (
                <div key={`url-${idx}`} className="preview-thumb-card">
                  <img src={imgSrc} alt={`Edit preview ${idx + 1}`} />
                  <button type="button" className="remove-img-btn" onClick={() => handleRemoveUrl(idx)}>✕</button>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="description" rows="3" className="form-textarea" value={formData.description || ''} onChange={handleInputChange}></textarea>
          </div>

          <div className="modal-footer">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListingModal;
