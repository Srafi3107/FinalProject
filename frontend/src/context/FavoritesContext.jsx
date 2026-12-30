import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';
import { favoriteService } from '../services/favoriteService';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const { isAuthenticated, user } = useAuth();
  const { showSuccess, showInfo, showError, showWarning } = useToast();

  const refreshFavorites = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setFavoriteIds([]);
      return;
    }
    try {
      const { favoriteIds: remoteIds } = await favoriteService.getFavoriteIds();
      setFavoriteIds(Array.isArray(remoteIds) ? remoteIds.map(Number) : []);
    } catch {
      setFavoriteIds([]);
    }
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  const isFavorite = (id) => favoriteIds.includes(Number(id));

  const toggleFavorite = async (id, listingTitle = 'Property') => {
    if (!isAuthenticated) {
      showWarning('Please log in to save properties.');
      return false;
    }
    const numId = Number(id);
    if (favoriteIds.includes(numId)) {
      try {
        await favoriteService.removeFavorite(numId);
        setFavoriteIds((prev) => prev.filter((item) => item !== numId));
        showInfo(`Removed "${listingTitle}" from saved list`);
        return true;
      } catch (error) {
        showError(error.response?.data?.message || 'Could not remove from saved list.');
        return false;
      }
    } else {
      try {
        await favoriteService.addFavorite(numId);
        setFavoriteIds((prev) => [...prev, numId]);
        showSuccess(`Saved "${listingTitle}"!`);
        return true;
      } catch (error) {
        showError(error.response?.data?.message || 'Could not save property.');
        return false;
      }
    }
  };

  const removeFavorite = async (id, listingTitle = 'Property') => {
    if (!isAuthenticated) return;
    const numId = Number(id);
    try {
      await favoriteService.removeFavorite(numId);
      setFavoriteIds((prev) => prev.filter((item) => item !== numId));
      showInfo(`Removed "${listingTitle}" from saved list`);
    } catch (error) {
      showError(error.response?.data?.message || 'Could not remove property.');
    }
  };

  const clearAllFavorites = async () => {
    if (!isAuthenticated) return;
    const currentIds = [...favoriteIds];
    try {
      await Promise.all(currentIds.map((id) => favoriteService.removeFavorite(id)));
      setFavoriteIds([]);
      showInfo('Cleared all saved properties');
    } catch (error) {
      showError(error.response?.data?.message || 'Could not clear saved properties.');
      refreshFavorites();
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        clearAllFavorites,
        refreshFavorites,
        favoritesCount: favoriteIds.length
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    return {
      favoriteIds: [],
      isFavorite: () => false,
      toggleFavorite: async () => false,
      removeFavorite: async () => {},
      clearAllFavorites: async () => {},
      refreshFavorites: async () => {},
      favoritesCount: 0
    };
  }
  return context;
};

export default FavoritesContext;
