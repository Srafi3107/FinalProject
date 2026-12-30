import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useToast } from './ToastContext';

export const AuthContext = createContext(null);

const LEGACY_CACHE_KEYS = [
  'homematch_requests_cache',
  'homematch_tenant_profile_cache',
  'homematch_favorite_listing_ids',
  'homematch_user_reviews',
  'homematch_roommate_requests'
];

const clearLegacyCaches = () => {
  try {
    LEGACY_CACHE_KEYS.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore storage errors
  }
};

const getSavedAvatarForUser = (userObj) => {
  if (!userObj) return '';
  try {
    const map = JSON.parse(localStorage.getItem('homematch_avatars') || '{}');
    const key = userObj.email || String(userObj.id || '');
    return map[key] || userObj.avatar || '';
  } catch {
    return userObj.avatar || '';
  }
};

const attachSavedAvatar = (userObj) => {
  if (!userObj) return null;
  return { ...userObj, avatar: getSavedAvatarForUser(userObj) };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('homematch_user');
      return storedUser ? attachSavedAvatar(JSON.parse(storedUser)) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('homematch_token') || null);
  const [loading, setLoading] = useState(true);
  const { showSuccess, showError, showInfo } = useToast();

  // Clear obsolete mock localStorage caches and verify session on mount
  useEffect(() => {
    clearLegacyCaches();

    const checkAuthStatus = async () => {
      const savedToken = localStorage.getItem('homematch_token');
      if (savedToken) {
        try {
          const res = await api.get('/auth/me');
          if (res.data?.success && res.data?.user) {
            const withAvatar = attachSavedAvatar(res.data.user);
            setUser(withAvatar);
            setToken(savedToken);
            localStorage.setItem('homematch_user', JSON.stringify(withAvatar));
          } else {
            throw new Error('Invalid session');
          }
        } catch (error) {
          if (error.response?.status === 401 || error.response?.status === 403 || savedToken === 'mock_demo_jwt_token_for_viva') {
            localStorage.removeItem('homematch_token');
            localStorage.removeItem('homematch_user');
            setUser(null);
            setToken(null);
          }
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const persistSession = (newToken, newUser) => {
    clearLegacyCaches();
    const withAvatar = attachSavedAvatar(newUser);
    setToken(newToken);
    setUser(withAvatar);
    localStorage.setItem('homematch_token', newToken);
    localStorage.setItem('homematch_user', JSON.stringify(withAvatar));
    return withAvatar;
  };

  const registerUser = async (userData) => {
    try {
      const res = await api.post('/auth/register', userData);
      if (res.data?.success) {
        const savedUser = persistSession(res.data.token, res.data.user);
        showSuccess(res.data.message || 'Account created successfully!');
        return { success: true, user: savedUser };
      }
      return { success: false, message: res.data?.message || 'Registration failed' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Registration failed. Check server connection.';
      showError(message);
      return { success: false, message };
    }
  };

  const loginUser = async (credentials) => {
    try {
      const res = await api.post('/auth/login', credentials);
      if (res.data?.success) {
        const savedUser = persistSession(res.data.token, res.data.user);
        showSuccess(res.data.message || 'Logged in successfully!');
        return { success: true, user: savedUser };
      }
      return { success: false, message: res.data?.message || 'Login failed' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Invalid credentials or server offline.';
      showError(message);
      return { success: false, message };
    }
  };

  const logoutUser = useCallback(() => {
    localStorage.removeItem('homematch_token');
    localStorage.removeItem('homematch_user');
    clearLegacyCaches();
    setUser(null);
    setToken(null);
    showInfo('Logged out of HomeMatch.');
  }, [showInfo]);

  /**
   * Test account quick login — authenticates strictly via POST /api/auth/login
   */
  const demoLogin = async (role = 'tenant') => {
    const emailByRole = {
      admin: 'admin@homematch.bd',
      owner: 'mofazzal@gmail.com',
      tenant: 'tanvir@homematch.bd'
    };
    const email = emailByRole[role] || emailByRole.tenant;
    return loginUser({ email, password: 'password123' });
  };

  const updateAvatar = (avatarDataUrl) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, avatar: avatarDataUrl || '' };
      try {
        localStorage.setItem('homematch_user', JSON.stringify(updated));
        const map = JSON.parse(localStorage.getItem('homematch_avatars') || '{}');
        const key = updated.email || String(updated.id || '');
        if (avatarDataUrl) {
          map[key] = avatarDataUrl;
        } else {
          delete map[key];
        }
        localStorage.setItem('homematch_avatars', JSON.stringify(map));
      } catch (e) {
        console.warn('Could not save avatar locally:', e);
      }
      return updated;
    });
    showSuccess(avatarDataUrl ? 'Profile picture updated.' : 'Profile picture removed.');
  };

  const refreshUser = (partialUser) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partialUser };
      localStorage.setItem('homematch_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register: registerUser,
        login: loginUser,
        logout: logoutUser,
        demoLogin,
        updateAvatar,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
