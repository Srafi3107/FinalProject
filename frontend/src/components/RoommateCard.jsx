import React, { useState } from 'react';
import './RoommateCard.css';

const RoommateCard = ({ roommate, candidate, onSendRequest }) => {
  const [requestSent, setRequestSent] = useState(false);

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
    bio,
    smoking,
    cleanliness,
    sleepTime,
    matchScore = 85
  } = data;

  const handleRequestClick = () => {
    setRequestSent(!requestSent);
    if (onSendRequest) onSendRequest(id, !requestSent);
  };

  const sleepLabel =
    sleepTime === 'early'
      ? 'Early sleeper'
      : sleepTime === 'night_owl'
      ? 'Night owl'
      : 'Normal sleep';

  return (
    <div className="roommate-row-item">
      <div className="roommate-initial-box">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          />
        ) : (
          name ? name.charAt(0).toUpperCase() : 'R'
        )}
      </div>

      <div className="roommate-row-main">
        <div className="roommate-row-top">
          <strong>{name}</strong> ({age}, {gender === 'female' ? 'Female' : 'Male'})
          <span className="roommate-row-occ">
            {' — '}{occupation}{institution ? `, ${institution}` : ''}
          </span>
        </div>

        <div className="roommate-row-meta">
          Areas: {preferredAreas.join(', ')} &middot;{' '}
          {smoking === 'non_smoker' ? 'Non-smoker' : 'Smoker'} &middot;{' '}
          Cleanliness {cleanliness}/5 &middot; {sleepLabel}
        </div>

        {bio && <div className="roommate-row-bio">{bio}</div>}
      </div>

      <div className="roommate-row-right">
        <div className="roommate-row-budget">৳ {Number(budget).toLocaleString()}/mo</div>
        <div className="roommate-row-actions">
          <span className="roommate-row-match">{matchScore}% match</span>
          <button
            type="button"
            className={`btn ${requestSent ? 'btn-outline' : 'btn-primary'} btn-sm`}
            onClick={handleRequestClick}
          >
            {requestSent ? 'Sent' : 'Request'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoommateCard;
