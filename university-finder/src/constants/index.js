// API Configuration
export const API_CONFIG = {
  UNIVERSITIES_API: 'http://universities.hipolabs.com/search',
  UNIVERSITIES_API_HTTPS: 'https://universities.hipolabs.com/search',
  TIMEOUT: 10000,
  MAX_RESULTS: 100
};

// Search Filters
export const SEARCH_FILTERS = {
  RANKING: {
    TOP_10: { min: 1, max: 10, label: 'Top 10' },
    TOP_50: { min: 1, max: 50, label: 'Top 50' },
    TOP_100: { min: 1, max: 100, label: 'Top 100' },
    ALL: { min: 1, max: 1000, label: 'All Rankings' }
  },
  FEES: {
    FREE: { min: 0, max: 0, label: 'Free' },
    LOW: { min: 0, max: 10000, label: 'Under $10k' },
    MEDIUM: { min: 10000, max: 30000, label: '$10k - $30k' },
    HIGH: { min: 30000, max: 100000, label: 'Above $30k' }
  },
  TYPE: {
    PUBLIC: 'Public',
    PRIVATE: 'Private',
    ALL: 'All Types'
  }
};

// Course Categories
export const COURSE_CATEGORIES = [
  'Computer Science', 'Engineering', 'Medicine', 'Business', 'Law',
  'Arts & Humanities', 'Natural Sciences', 'Social Sciences',
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics',
  'Psychology', 'Architecture', 'Design', 'Education'
];

// University Types
export const UNIVERSITY_TYPES = ['Public', 'Private', 'Research', 'Liberal Arts', 'Technical'];

// Sorting Options
export const SORT_OPTIONS = [
  { value: 'ranking', label: 'Ranking' },
  { value: 'name', label: 'Name' },
  { value: 'country', label: 'Country' },
  { value: 'established', label: 'Year Established' },
  { value: 'fees', label: 'Fees' }
];