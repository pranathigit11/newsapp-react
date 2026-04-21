/**
 * NewsWave — API Service Layer
 * All NewsAPI calls are centralized here.
 * Uses environment variables for API key and base URL.
 */

const BASE_URL = import.meta.env.VITE_NEWS_API_BASE || 'https://newsapi.org/v2';
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

/**
 * Generic fetch wrapper with error handling
 * @param {string} endpoint - API endpoint path
 * @param {object} params - Query parameters
 * @returns {Promise<object>} API response data
 */
async function apiFetch(endpoint, params = {}) {
  // Add API key to all requests
  params.apiKey = API_KEY;

  // Build URL with query params
  const url = new URL(`${BASE_URL}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.append(key, value);
    }
  });

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      // Handle specific NewsAPI error codes
      if (response.status === 426) {
        throw new Error('API_UPGRADE_REQUIRED: Free plan does not support this request from a deployed site. Use localhost.');
      }
      if (response.status === 429) {
        throw new Error('API_RATE_LIMIT: You have reached the API rate limit. Please wait a moment.');
      }
      if (response.status === 401) {
        throw new Error('API_KEY_INVALID: Please check your API key in the .env file.');
      }

      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === 'error') {
      throw new Error(data.message || 'Unknown API error');
    }

    return data;
  } catch (error) {
    // Re-throw API errors, wrap network errors
    if (error.message.startsWith('API_')) {
      throw error;
    }
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('NETWORK_ERROR: Unable to connect. Please check your internet connection.');
    }
    throw error;
  }
}

/**
 * Fetch top headlines
 * @param {string} country - Country ISO code (e.g., 'us')
 * @param {string} category - Category (e.g., 'technology')
 * @param {number} page - Page number
 * @param {number} pageSize - Articles per page
 * @returns {Promise<{articles: Array, totalResults: number}>}
 */
export async function fetchTopHeadlines(country = 'us', category = '', page = 1, pageSize = 12) {
  const params = { country, page, pageSize };
  if (category && category !== 'general') {
    params.category = category;
  }
  const data = await apiFetch('/top-headlines', params);
  return {
    articles: data.articles || [],
    totalResults: data.totalResults || 0,
  };
}

/**
 * Search news articles (uses /everything endpoint)
 * @param {string} query - Search query
 * @param {number} page - Page number
 * @param {number} pageSize - Articles per page
 * @param {string} sortBy - Sort order: relevancy, popularity, publishedAt
 * @returns {Promise<{articles: Array, totalResults: number}>}
 */
export async function searchNews(query, page = 1, pageSize = 12, sortBy = 'publishedAt') {
  if (!query || query.trim().length === 0) {
    return { articles: [], totalResults: 0 };
  }
  const data = await apiFetch('/everything', {
    q: query.trim(),
    page,
    pageSize,
    sortBy,
    language: 'en',
  });
  return {
    articles: data.articles || [],
    totalResults: data.totalResults || 0,
  };
}

/**
 * Fetch news sources
 * @param {string} category - Optional category filter
 * @param {string} country - Optional country filter
 * @returns {Promise<Array>} List of sources
 */
export async function fetchSources(category = '', country = '') {
  const params = {};
  if (category) params.category = category;
  if (country) params.country = country;
  const data = await apiFetch('/top-headlines/sources', params);
  return data.sources || [];
}
