import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import ProfilePhotoPicker from '../common/ProfilePhotoPicker';
import Button from '../common/Button';

const TenantProfileView = ({ profile, onSwitchTab, onSavePersonal }) => {
  const { user, updateAvatar } = useAuth();
  const {
    name,
    email,
    phone,
    university,
    institution,
    occupation,
    age,
    gender,
    isVerified,
    avatar,
    bio,
    housingPreferences = {},
    lifestyleHabits = {}
  } = profile;

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formData, setFormData] = useState({
    name: name || '',
    phone: phone || '',
    age: age || '',
    gender: gender || 'male',
    occupation: occupation || '',
    institution: institution || university || '',
    bio: bio || ''
  });

  const activeAvatar = user?.avatar !== undefined ? user.avatar : avatar;
  const completenessScore = profile.completeness !== undefined ? profile.completeness : 0;

  const handleEditOpen = () => {
    setFormData({
      name: profile.name || '',
      phone: profile.phone || '',
      age: profile.age || '',
      gender: profile.gender || 'male',
      occupation: profile.occupation || '',
      institution: profile.institution || profile.university || '',
      bio: profile.bio || ''
    });
    setFormError(null);
    setEditing(true);
  };

  const handleSubmitPersonal = async (e) => {
    e.preventDefault();
    setFormError(null);
    setSaving(true);
    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        gender: formData.gender,
        occupation: formData.occupation.trim(),
        institution: formData.institution.trim(),
        bio: formData.bio.trim()
      };
      if (formData.age !== '') payload.age = Number(formData.age);
      await onSavePersonal(payload);
      setEditing(false);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not update personal details.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-view-stack">
      <div className="card profile-header-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <ProfilePhotoPicker
            name={user?.name || name}
            currentAvatar={activeAvatar}
            onChangeAvatar={updateAvatar}
          />
          {!editing && onSavePersonal && (
            <button type="button" className="btn btn-outline btn-sm" onClick={handleEditOpen}>
              Edit Personal Info
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSubmitPersonal} className="dashboard-form" style={{ marginTop: '1rem' }}>
            {formError && (
              <div style={{ color: '#b91c1c', background: '#fee2e2', padding: '0.5rem 0.75rem', borderRadius: '6px', marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                {formError}
              </div>
            )}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
              </div>
            </div>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" min="16" max="100" className="form-input" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-select" value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Occupation</label>
                <input className="form-input" placeholder="e.g. CSE Student / Software Engineer" value={formData.occupation} onChange={(e) => setFormData({ ...formData, occupation: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">University / Company</label>
                <input className="form-input" placeholder="e.g. NSU / BRACU" value={formData.institution} onChange={(e) => setFormData({ ...formData, institution: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea rows="2" className="form-textarea" value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button type="submit" variant="primary" size="sm" isLoading={saving}>Save</Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </form>
        ) : (
          <>
            <div className="profile-avatar-row">
              <div className="profile-info-header">
                <div className="profile-name-row">
                  <h2 className="profile-name">{user?.name || name}</h2>
                  {isVerified ? (
                    <span className="badge badge-success">Verified</span>
                  ) : (
                    <span className="badge badge-warning">Unverified</span>
                  )}
                </div>
                <p className="profile-headline">
                  {occupation || 'Tenant'}{(institution || university) ? ` · ${institution || university}` : ''}
                </p>
                <div className="profile-contacts">
                  <span>{user?.email || email}</span>
                  <span>{user?.phone || phone}</span>
                  {age && <span>Age {age}</span>}
                </div>
              </div>
            </div>

            <div className="completeness-wrapper">
              <div className="completeness-text-row">
                <span className="completeness-label">Profile Completeness</span>
                <span className="completeness-val">{completenessScore}%</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${completenessScore}%` }}></div>
              </div>
            </div>

            {bio && (
              <div className="profile-bio-box">
                <span className="bio-label">About Me:</span>
                <p className="bio-text">"{bio}"</p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="grid-2 profile-details-grid">
        <div className="card summary-card">
          <div className="summary-card-header">
            <h3>Housing Needs Summary</h3>
            <button type="button" className="edit-tab-link" onClick={() => onSwitchTab('housing')}>
              Edit
            </button>
          </div>

          <div className="summary-list">
            <div className="summary-row">
              <span className="summary-lbl">Target Monthly Budget:</span>
              <strong className="summary-val text-primary">
                ৳ {Number(housingPreferences.targetBudget || 15000).toLocaleString()} / mo
              </strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Preferred Areas:</span>
              <div className="summary-tags">
                {(housingPreferences.preferredAreas || []).length > 0
                  ? housingPreferences.preferredAreas.map((a) => <span key={a} className="area-tag">{a}</span>)
                  : <span className="text-muted">Not set</span>}
              </div>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Room / Flat Type:</span>
              <strong className="summary-val">
                {housingPreferences.roomType === 'bachelor' && 'Bachelor Sublet Room'}
                {housingPreferences.roomType === 'flat' && 'Entire Flat (Shared)'}
                {housingPreferences.roomType === 'seat' && 'Student Mess Seat'}
              </strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Furnished Status:</span>
              <strong className="summary-val">{housingPreferences.furnished || 'Any'}</strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Required Amenities:</span>
              <div className="summary-amenities-pills">
                {housingPreferences.wifiRequired && <span className="amenity-pill">WiFi</span>}
                {housingPreferences.gasRequired && <span className="amenity-pill">Gas Line</span>}
                {housingPreferences.liftRequired && <span className="amenity-pill">Lift</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="card summary-card">
          <div className="summary-card-header">
            <h3>Lifestyle &amp; Habits</h3>
            <button type="button" className="edit-tab-link" onClick={() => onSwitchTab('lifestyle')}>
              Edit
            </button>
          </div>

          <div className="summary-list">
            <div className="summary-row">
              <span className="summary-lbl">Smoking Habit:</span>
              <strong className="summary-val">
                {lifestyleHabits.smoking === 'non_smoker' ? 'Non-Smoker' : lifestyleHabits.smoking === 'occasional' ? 'Occasional' : 'Smoker'}
              </strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Cleanliness Level:</span>
              <strong className="summary-val">{lifestyleHabits.cleanliness || 5}/5</strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Sleep Hours:</span>
              <strong className="summary-val">
                {lifestyleHabits.sleepTime === 'early' && 'Early Bird'}
                {lifestyleHabits.sleepTime === 'normal' && 'Normal'}
                {lifestyleHabits.sleepTime === 'night_owl' && 'Night Owl'}
              </strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Cooking Routine:</span>
              <strong className="summary-val">
                {lifestyleHabits.cookingFrequency === 'daily' && 'Daily'}
                {lifestyleHabits.cookingFrequency === 'occasional' && 'Occasional'}
                {lifestyleHabits.cookingFrequency === 'none' && 'None'}
              </strong>
            </div>

            <div className="summary-row">
              <span className="summary-lbl">Guest Policy:</span>
              <strong className="summary-val">
                {lifestyleHabits.guestsPolicy === 'weekends_only' && 'Weekends Only'}
                {lifestyleHabits.guestsPolicy === 'no_guests' && 'No Guests'}
                {lifestyleHabits.guestsPolicy === 'flexible' && 'Flexible'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantProfileView;
