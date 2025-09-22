import React, { createContext, useContext, useReducer } from 'react';

const SearchContext = createContext();

const initialState = {
  universities: [],
  loading: false,
  error: null,
  filters: {
    name: '',
    country: '',
    course: '',
    ranking: 'ALL',
    fees: 'ALL',
    type: 'ALL'
  },
  sortBy: 'ranking',
  favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
  searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]')
};

function searchReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_UNIVERSITIES':
      return { ...state, universities: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, universities: [] };
    case 'UPDATE_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    case 'ADD_FAVORITE':
      const newFavorites = [...state.favorites, action.payload];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return { ...state, favorites: newFavorites };
    case 'REMOVE_FAVORITE':
      const filteredFavorites = state.favorites.filter(fav => fav.name !== action.payload.name);
      localStorage.setItem('favorites', JSON.stringify(filteredFavorites));
      return { ...state, favorites: filteredFavorites };
    case 'ADD_TO_HISTORY':
      const newHistory = [action.payload, ...state.searchHistory.slice(0, 9)];
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      return { ...state, searchHistory: newHistory };
    case 'CLEAR_FILTERS':
      return { ...state, filters: initialState.filters };
    default:
      return state;
  }
}

export function SearchProvider({ children }) {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  return (
    <SearchContext.Provider value={{ state, dispatch }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
}