import React, { useRef, useState } from 'react';

const resizeImageToDataUrl = (file, maxSize = 280) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const ProfilePhotoPicker = ({ name, currentAvatar, onChangeAvatar }) => {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      if (onChangeAvatar) onChangeAvatar(dataUrl);
    } catch (err) {
      console.error('Failed to read image:', err);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
      <div
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '1px solid #d1d5db',
          backgroundColor: '#e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          fontWeight: 600,
          color: '#1f2937',
          flexShrink: 0
        }}
      >
        {currentAvatar ? (
          <img
            src={currentAvatar}
            alt={name || 'Profile'}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <span>{name ? name.charAt(0).toUpperCase() : 'U'}</span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {busy ? 'Uploading...' : currentAvatar ? 'Change Picture' : 'Upload Picture'}
          </button>

          {currentAvatar && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onChangeAvatar && onChangeAvatar('')}
            >
              Remove
            </button>
          )}
        </div>
        <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
          JPG or PNG. Saved automatically to your account.
        </span>
      </div>
    </div>
  );
};

export default ProfilePhotoPicker;
