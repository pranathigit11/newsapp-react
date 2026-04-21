/**
 * NewsWave — App Constants
 * Categories, countries, and configuration values
 */

// News categories supported by NewsAPI
export const CATEGORIES = [
  { id: 'general', label: 'General', icon: '🌐' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'technology', label: 'Technology', icon: '💻' },
  { id: 'science', label: 'Science', icon: '🔬' },
  { id: 'health', label: 'Health', icon: '🏥' },
  { id: 'sports', label: 'Sports', icon: '⚽' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
];

// Supported countries with ISO codes
export const COUNTRIES = [
  { code: 'us', label: 'United States', flag: '🇺🇸' },
  { code: 'gb', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'in', label: 'India', flag: '🇮🇳' },
  { code: 'ca', label: 'Canada', flag: '🇨🇦' },
  { code: 'au', label: 'Australia', flag: '🇦🇺' },
  { code: 'de', label: 'Germany', flag: '🇩🇪' },
  { code: 'fr', label: 'France', flag: '🇫🇷' },
  { code: 'jp', label: 'Japan', flag: '🇯🇵' },
  { code: 'ae', label: 'UAE', flag: '🇦🇪' },
  { code: 'za', label: 'South Africa', flag: '🇿🇦' },
];

// Default user preferences
export const DEFAULT_PREFERENCES = {
  country: 'us',
  category: 'general',
  theme: 'dark',
};

// API configuration
export const API_PAGE_SIZE = 12;

// Debounce delay for search (ms)
export const DEBOUNCE_DELAY = 400;

// Maximum recent searches to store
export const MAX_RECENT_SEARCHES = 8;
