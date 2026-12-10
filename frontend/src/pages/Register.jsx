import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [role, setRole] = useState('tenant');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const bdPhoneRegex = /^01[3-9]\d{8}$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!bdPhoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Enter 11-digit BD number (e.g. 01712345678).';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'Please accept the community guidelines.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);
    const formErrors = validate();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      role
    });

    setIsSubmitting(false);

    if (result.success) {
      setStatusMessage({
        type: 'success',
        text: `Account created for ${formData.name}.`
      });
      setTimeout(() => {
        if (role === 'owner') {
          navigate('/owner-dashboard');
        } else {
          navigate('/dashboard');
        }
      }, 800);
    } else {
      setStatusMessage({
        type: 'error',
        text: result.message || 'Registration failed.'
      });
    }
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card auth-card-wide">
          <div className="auth-header">
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">
              Register as a tenant looking for a room/flatmate, or a property owner.
            </p>
          </div>

          {statusMessage && (
            <div className={`auth-alert alert-${statusMessage.type}`}>
              {statusMessage.text}
            </div>
          )}

          <div className="role-selection-section">
            <label className="role-selector-label">Account Type:</label>
            <div className="role-cards-grid">
              <button
                type="button"
                className={`role-card-btn ${role === 'tenant' ? 'selected' : ''}`}
                onClick={() => setRole('tenant')}
              >
                <span className="role-title">Tenant / Roommate</span>
                <span className="role-desc">Find houses or roommates</span>
              </button>

              <button
                type="button"
                className={`role-card-btn ${role === 'owner' ? 'selected' : ''}`}
                onClick={() => setRole('owner')}
              >
                <span className="role-title">Property Owner</span>
                <span className="role-desc">Post rooms or flats for rent</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <Input
              label="Full Name"
              id="reg-name"
              name="name"
              type="text"
              placeholder="e.g. Tanvir Ahmed"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
              autoComplete="name"
            />

            <div className="form-row">
              <Input
                label="Email"
                id="reg-email"
                name="email"
                type="email"
                placeholder="name@email.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
                autoComplete="email"
              />

              <Input
                label="Phone Number"
                id="reg-phone"
                name="phone"
                type="tel"
                placeholder="01712345678"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                required
                autoComplete="tel"
              />
            </div>

            <div className="form-row">
              <Input
                label="Password"
                id="reg-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
                autoComplete="new-password"
                rightElement={
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                }
              />

              <Input
                label="Confirm Password"
                id="reg-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                required
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                />
                <span>I agree to follow safe community rules.</span>
              </label>
              {errors.agreeTerms && <span className="field-error-text">{errors.agreeTerms}</span>}
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isLoading={isSubmitting}
            >
              {`Register as ${role === 'tenant' ? 'Tenant' : 'Property Owner'}`}
            </Button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
