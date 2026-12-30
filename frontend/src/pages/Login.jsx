import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, demoLogin } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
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

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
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
    const result = await login({
      email: formData.email,
      password: formData.password
    });

    setIsSubmitting(false);

    if (result.success) {
      const userRole = result.user?.role;
      setStatusMessage({
        type: 'success',
        text: `Signed in as ${result.user?.name || 'User'}.`
      });
      setTimeout(() => {
        if (userRole === 'admin') {
          navigate('/admin');
        } else if (userRole === 'owner') {
          navigate('/owner-dashboard');
        } else {
          navigate('/dashboard');
        }
      }, 500);
    } else {
      setStatusMessage({
        type: 'error',
        text: result.message || 'Invalid email or password.'
      });
    }
  };

  const fillQuickAccount = (email, password) => {
    setFormData({
      email,
      password,
      rememberMe: true
    });
    setErrors({});
    setStatusMessage(null);
  };

  const handleQuickDemo = async (role) => {
    setStatusMessage(null);
    setIsSubmitting(true);
    const result = await demoLogin(role);
    setIsSubmitting(false);
    if (result?.success) {
      if (role === 'admin') navigate('/admin');
      else if (role === 'owner') navigate('/owner-dashboard');
      else navigate('/dashboard');
    } else {
      setStatusMessage({
        type: 'error',
        text: result?.message || 'Could not sign in to test account.'
      });
    }
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Login to HomeMatch</h1>
            <p className="auth-subtitle">
              Sign in to manage your listings, preferences, and requests.
            </p>
          </div>

          {statusMessage && (
            <div className={`auth-alert alert-${statusMessage.type}`}>
              {statusMessage.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <Input
              label="Email"
              id="login-email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              autoComplete="email"
            />

            <div className="password-field-container">
              <div className="label-with-link">
                <span className="custom-input-label">
                  Password <span className="input-required-star">*</span>
                </span>
                <button
                  type="button"
                  className="link-btn forgot-link"
                  onClick={() => alert('For demo accounts, use password: password123')}
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
                autoComplete="current-password"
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
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isLoading={isSubmitting}
            >
              Sign In
            </Button>
          </form>

          <div className="demo-accounts-box">
            <span className="demo-title">Test Accounts (password: password123)</span>
            <div className="demo-pills">
              <button
                type="button"
                className="demo-pill"
                onClick={() => fillQuickAccount('tanvir@homematch.bd', 'password123')}
              >
                Tenant (tanvir@)
              </button>
              <button
                type="button"
                className="demo-pill"
                onClick={() => fillQuickAccount('mofazzal@gmail.com', 'password123')}
              >
                Owner (mofazzal@)
              </button>
              <button
                type="button"
                className="demo-pill"
                onClick={() => fillQuickAccount('admin@homematch.bd', 'password123')}
              >
                Admin (admin@)
              </button>
            </div>
            <div className="demo-quick-row">
              Quick login:{' '}
              <button type="button" className="link-btn" onClick={() => handleQuickDemo('tenant')}>Tenant</button>
              {' · '}
              <button type="button" className="link-btn" onClick={() => handleQuickDemo('owner')}>Owner</button>
              {' · '}
              <button type="button" className="link-btn" onClick={() => handleQuickDemo('admin')}>Admin</button>
            </div>
          </div>

          <div className="auth-footer">
            <p>
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
