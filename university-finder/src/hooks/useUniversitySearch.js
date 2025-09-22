import { useCallback } from 'react';
import { useSearch } from '../context/SearchContext';
import universityService from '../services/universityService';

export function useUniversitySearch() {
  const { state, dispatch } = useSearch();

  const searchUniversities = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      const mergedFilters = { ...state.filters, ...filters };
      const results = await universityService.searchUniversities(mergedFilters);
      const sortedResults = universityService.sortUniversities(results, state.sortBy);
      
      dispatch({ type: 'SET_UNIVERSITIES', payload: sortedResults });
      
      // Only update filters if not showing famous universities
      if (!filters.showFamous) {
        dispatch({ type: 'UPDATE_FILTERS', payload: filters });
      }
      
      // Add to search history
      if ((mergedFilters.name || mergedFilters.country) && !filters.showFamous) {
        dispatch({ 
          type: 'ADD_TO_HISTORY', 
          payload: { 
            ...mergedFilters, 
            timestamp: Date.now(),
            resultCount: results.length 
          }
        });
      }
    } catch (error) {
      console.error('Search error:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.filters, state.sortBy, dispatch]);

  const updateFilters = useCallback((filters) => {
    dispatch({ type: 'UPDATE_FILTERS', payload: filters });
  }, [dispatch]);

  const setSortBy = useCallback((sortBy) => {
    dispatch({ type: 'SET_SORT', payload: sortBy });
    if (state.universities.length > 0) {
      const sorted = universityService.sortUniversities(state.universities, sortBy);
      dispatch({ type: 'SET_UNIVERSITIES', payload: sorted });
    }
  }, [dispatch, state.universities]);

  const addToFavorites = useCallback((university) => {
    dispatch({ type: 'ADD_FAVORITE', payload: university });
  }, [dispatch]);

  const removeFromFavorites = useCallback((university) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: university });
  }, [dispatch]);

  const clearFilters = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTERS' });
  }, [dispatch]);

  const isFavorite = useCallback((university) => {
    return state.favorites.some(fav => fav.name === university.name);
  }, [state.favorites]);

  return {
    universities: state.universities,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    sortBy: state.sortBy,
    favorites: state.favorites,
    searchHistory: state.searchHistory,
    searchUniversities,
    updateFilters,
    setSortBy,
    addToFavorites,
    removeFromFavorites,
    clearFilters,
    isFavorite
  };
}