import React, { useState, useEffect } from 'react';
import { requestService } from '../services/requestService';
import { useAuth } from '../context/AuthContext';
import './VisitModal.css';

const VisitModal = ({ isOpen, onClose, listing, initialType = 'visit', onScheduled }) => {
  const { user } = useAuth();

  const TIME_SLOTS = [
    '10:30 AM - 11:30 AM (Morning)',
    '02:30 PM - 03:30 PM (Afternoon)',
    '04:30 PM - 05:30 PM (Evening)',
    '06:30 PM - 07:30 PM (After Maghrib)'
  ];

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  const [requestType, setRequestType] = useState(initialType || 'visit');
  const [preferredDate, setPreferredDate] = useState(minDateStr);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [offerRent, setOfferRent] = useState(listing?.rent || 15000);
  const [visitorName, setVisitorName] = useState(user?.name || '');
  const [visitorPhone, setVisitorPhone] = useState(user?.phone || '');
  const [numberOfPeople, setNumberOfPeople] = useState('1');
  const [specialNote, setSpecialNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (initialType) setRequestType(initialType);
    if (listing?.rent) setOfferRent(listing.rent);
    if (user?.name) setVisitorName(user.name);
    if (user?.phone) setVisitorPhone(user.phone);
  }, [initialType, listing, user, isOpen]);

  if (!isOpen || !listing) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const payload = {
        listingId: listing.id,
        type: requestType,
        targetDate: preferredDate,
        preferredSlot: requestType === 'visit' ? preferredTime : null,
        numberOfVisitors: Number(numberOfPeople),
        offerRent: requestType === 'rent' ? Number(offerRent) : null,
        message: specialNote
      };

      const res = await requestService.createRequest(payload);

      if (res?.success) {
        setIsSuccess(true);
        if (onScheduled) {
          onScheduled({
            ...payload,
            requestId: res.request?.id
          });
        }
      } else {
        setErrorMessage(res?.message || 'Failed to submit request.');
      }
    } catch (err) {
      setErrorMessage(err.response?.data?.message || err.message || 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    setSpecialNote('');
    onClose();
  };

  return (
    <div className="modal-backdrop-overlay" onClick={handleResetAndClose}>
      <div
        className="visit-modal-card card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="visit-modal-title"
      >
        <button
          type="button"
          className="modal-close-icon-btn"
          onClick={handleResetAndClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {isSuccess ? (
          <div className="visit-success-view">
            <div className="success-icon-badge">✓</div>
            <h3 className="success-title">
              {requestType === 'visit' ? 'Visit Scheduled Successfully!' : 'Rent Application Submitted!'}
            </h3>
            <p className="success-subtitle">
              Your inquiry has been saved and sent to <strong>{listing.owner?.name || 'Owner'}</strong>.
            </p>

            <div className="scheduled-summary-card">
              <div className="summary-row">
                <span>Property:</span>
                <strong>{listing.title}</strong>
              </div>
              <div className="summary-row">
                <span>{requestType === 'visit' ? 'Visit Date' : 'Target Move-in'}:</span>
                <strong>{preferredDate}</strong>
              </div>
              {requestType === 'visit' ? (
                <div className="summary-row">
                  <span>Time Slot:</span>
                  <strong>{preferredTime}</strong>
                </div>
              ) : (
                <div className="summary-row">
                  <span>Offered Monthly Rent:</span>
                  <strong>৳ {Number(offerRent).toLocaleString()} / mo</strong>
                </div>
              )}
              <div className="summary-row">
                <span>Applicant:</span>
                <strong>{visitorName} ({visitorPhone})</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg full-width"
              onClick={handleResetAndClose}
            >
              Done &amp; Close
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header-area">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${requestType === 'visit' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setRequestType('visit')}
                >
                  Schedule Visit
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${requestType === 'rent' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setRequestType('rent')}
                >
                  Send Rent Request
                </button>
              </div>

              <h2 id="visit-modal-title" className="modal-main-heading">
                {requestType === 'visit' ? 'Schedule a Flat Visit' : 'Apply for Rent / Sublet'}
              </h2>
              <p className="modal-sub-text">
                {requestType === 'visit'
                  ? `Book an inspection for ${listing.title} in ${listing.area}.`
                  : `Send your rent application to ${listing.owner?.name || 'the owner'}.`}
              </p>
            </div>

            {errorMessage && (
              <div style={{ padding: '0.6rem 0.9rem', borderRadius: '6px', marginBottom: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', fontSize: '0.875rem' }}>
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="visit-form">
              <div className="visit-form-grid">
                <div className="form-group">
                  <label className="input-label">
                    {requestType === 'visit' ? 'Preferred Visit Date:' : 'Target Move-in Date:'}
                  </label>
                  <input
                    type="date"
                    min={minDateStr}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    required
                    className="modal-input"
                  />
                </div>

                {requestType === 'visit' ? (
                  <div className="form-group">
                    <label className="input-label">Preferred Time Slot:</label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="modal-input modal-select"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="form-group">
                    <label className="input-label">Offered Monthly Rent (BDT):</label>
                    <input
                      type="number"
                      min="1000"
                      step="500"
                      value={offerRent}
                      onChange={(e) => setOfferRent(e.target.value)}
                      required
                      className="modal-input"
                    />
                  </div>
                )}

                <div className="form-group">
                  <label className="input-label">Your Name:</label>
                  <input
                    type="text"
                    value={visitorName}
                    readOnly
                    className="modal-input"
                  />
                </div>

                <div className="form-group">
                  <label className="input-label">Mobile Number:</label>
                  <input
                    type="tel"
                    value={visitorPhone}
                    readOnly
                    className="modal-input"
                  />
                </div>

                <div className="form-group">
                  <label className="input-label">
                    {requestType === 'visit' ? 'Number of Visitors:' : 'Number of Occupants:'}
                  </label>
                  <select
                    value={numberOfPeople}
                    onChange={(e) => setNumberOfPeople(e.target.value)}
                    className="modal-input modal-select"
                  >
                    <option value="1">1 Person (Self)</option>
                    <option value="2">2 Persons</option>
                    <option value="3">3+ Persons</option>
                  </select>
                </div>

                <div className="form-group full-row">
                  <label className="input-label">
                    {requestType === 'visit' ? 'Note for Landlord (Optional):' : 'Application Message:'}
                  </label>
                  <textarea
                    rows="2"
                    value={specialNote}
                    onChange={(e) => setSpecialNote(e.target.value)}
                    placeholder="Add any questions or details for the property owner..."
                    className="modal-input modal-textarea"
                  />
                </div>
              </div>

              <div className="owner-compact-alert">
                <span>Listing Owner: <strong>{listing.owner?.name || 'Landlord'}</strong></span>
                {listing.owner?.phone && (
                  <span className="owner-phone">({listing.owner.phone})</span>
                )}
              </div>

              <div className="modal-actions-row">
                <button type="button" className="btn btn-ghost" onClick={handleResetAndClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting
                    ? 'Submitting...'
                    : requestType === 'visit'
                    ? 'Confirm Visit Schedule'
                    : 'Submit Rent Application'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default VisitModal;
