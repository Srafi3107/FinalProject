import React, { useState } from 'react';
import './RoommateCard.css';

const RoommateCard = ({ roommate, candidate, onSendRequest }) => {
  const [requestSent, setRequestSent] = useState(false);
  const [showBio, setShowBio] = useState(false);

  const data = roommate || candidate;
  if (!data) return null;

  const {
    id,
    name,
    age,
    gender,
    occupation,
    institution,
    avatar,
    preferredAreas = [],
    budget,
    isVerified,
    bio,
    smoking,
    cleanliness,
    sleepTime,
    cookingFrequency,
    matchScore = 85,
    reasons = []
  } = data;

  const handleRequestClick = () => {
    setRequestSent(!requestSent);
    if (onSendRequest) onSendRequest(id, !requestSent);
  };

  return (
    <div className="roommate-card">
      <div className="roommate-header">
        <img src={avatar} alt={name} className="roommate-avatar" />

        <div className="roommate-title-meta">
          <div className="name-age-row">
            <h3 className="roommate-name">{name}</h3>
            <span className="roommate-age">
              {age} yrs, {gender === 'female' ? 'Female' : 'Male'}
            </span>
            {isVerified && <span className="verified-text">(Verified)</span>}
          </div>
          <p className="roommate-occupation">
            {occupation}{institution ? ` — ${institution}` : ''}
          </p>
        </div>

        <div className="roommate-match-score">
          {matchScore}% match
        </div>
      </div>

      <div className="roommate-meta-line">
        <div>
          <span className="meta-label">Areas:</span>{' '}
          <span>{preferredAreas.join(', ')}</span>
        </div>
        <div>
          <span className="meta-label">Budget:</span>{' '}
          <strong>৳ {Number(budget).toLocaleString()}/mo</strong>
        </div>
      </div>

      <div className="roommate-habits-row">
        <span className="habit-item">
          {smoking === 'non_smoker' ? 'Non-smoker' : 'Smoker'}
        </span>
        <span className="habit-item">
          Cleanliness: {cleanliness}/5
        </span>
        <span className="habit-item">
          {sleepTime === 'early' && 'Early sleeper'}
          {sleepTime === 'normal' && 'Normal sleep'}
          {sleepTime === 'night_owl' && 'Night owl'}
        </span>
        <span className="habit-item">
          {cookingFrequency === 'daily' && 'Cooks daily'}
          {cookingFrequency === 'occasional' && 'Cooks sometimes'}
          {cookingFrequency === 'none' && 'Dines out'}
        </span>
      </div>

      {reasons && reasons.length > 0 && (
        <div className="roommate-reasons-box">
          <span className="reasons-title">Match notes:</span>
          <ul className="reasons-list">
            {reasons.slice(0, 3).map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>
      )}

      {showBio && bio && (
        <div className="roommate-bio-box">
          <p>"{bio}"</p>
        </div>
      )}

      <div className="roommate-card-footer">
        <button
          type="button"
          className="btn-bio-toggle"
          onClick={() => setShowBio(!showBio)}
        >
          {showBio ? 'Hide bio' : 'About me'}
        </button>

        <button
          type="button"
          className={`btn ${requestSent ? 'btn-outline' : 'btn-primary'} btn-sm`}
          onClick={handleRequestClick}
        >
          {requestSent ? 'Request Sent' : 'Send Request'}
        </button>
      </div>
    </div>
  );
};

export default RoommateCard;
