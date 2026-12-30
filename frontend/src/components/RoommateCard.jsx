import React from 'react';
import './RoommateCard.css';

const RoommateCard = ({
  roommate,
  candidate,
  requestState = null,
  onSendRequest,
  onRespondRequest
}) => {
  const data = roommate || candidate;
  if (!data) return null;

  const {
    id,
    name,
    age,
    gender,
    occupation,
    institution,
    university,
    avatar,
    preferredAreas = [],
    budget,
    targetBudget,
    bio,
    smoking,
    cleanliness,
    sleepTime,
    habits,
    matchScore = 0
  } = data;

  const displayBudget = budget ?? targetBudget ?? 15000;
  const displayInstitution = institution || university || '';
  const displaySmoking = smoking || habits?.smoking || 'non_smoker';
  const displayCleanliness = cleanliness ?? habits?.cleanliness ?? 3;
  const displaySleep = sleepTime || habits?.sleepTime || 'normal';

  const sleepLabel =
    displaySleep === 'early'
      ? 'Early sleeper'
      : displaySleep === 'night_owl'
      ? 'Night owl'
      : 'Normal sleep';

  const smokingLabel =
    displaySmoking === 'non_smoker'
      ? 'Non-smoker'
      : displaySmoking === 'occasional'
      ? 'Occasional smoker'
      : 'Smoker';

  const status = requestState?.status || null;
  const isIncoming = Boolean(requestState?.isIncoming);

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
          <strong>{name}</strong>
          {age ? ` (${age}, ${gender === 'female' ? 'Female' : 'Male'})` : ` (${gender === 'female' ? 'Female' : 'Male'})`}
          <span className="roommate-row-occ">
            {' — '}{occupation || 'Tenant'}{displayInstitution ? `, ${displayInstitution}` : ''}
          </span>
        </div>

        <div className="roommate-row-meta">
          Areas: {preferredAreas.length > 0 ? preferredAreas.join(', ') : 'Any'} &middot;{' '}
          {smokingLabel} &middot;{' '}
          Cleanliness {displayCleanliness}/5 &middot; {sleepLabel}
        </div>

        {bio && <div className="roommate-row-bio">{bio}</div>}
      </div>

      <div className="roommate-row-right">
        <div className="roommate-row-budget">৳ {Number(displayBudget).toLocaleString()}/mo</div>
        <div className="roommate-row-actions">
          {matchScore > 0 && <span className="roommate-row-match">{matchScore}% match</span>}

          {status === 'accepted' ? (
            <span className="badge badge-success">Matched</span>
          ) : status === 'pending' && isIncoming ? (
            <>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onRespondRequest && onRespondRequest(requestState.id, 'accepted')}
              >
                Accept
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onRespondRequest && onRespondRequest(requestState.id, 'rejected')}
              >
                Decline
              </button>
            </>
          ) : status === 'pending' && !isIncoming ? (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onSendRequest && onSendRequest(id)}
            >
              Cancel Request
            </button>
          ) : status === 'rejected' ? (
            <span className="text-muted" style={{ fontSize: '0.8rem' }}>Declined</span>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onSendRequest && onSendRequest(id)}
            >
              Request
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoommateCard;
