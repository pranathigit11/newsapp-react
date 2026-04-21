/**
 * NewsWave — Helper Utilities
 * Formatting, text manipulation, and general-purpose functions
 */

/**
 * Format a date string into a human-readable relative or absolute format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
export function formatDate(dateString) {
  if (!dateString) return 'Unknown date';

  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

/**
 * Truncate text to a specified length with ellipsis
 * @param {string} text - Source text
 * @param {number} maxLength - Max character length
 * @returns {string} Truncated text
 */
export function truncate(text, maxLength = 120) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '…';
}

/**
 * Generate a deterministic ID from an article (for URL routing)
 * Uses a simple hash of the article URL or title
 * @param {object} article - News article object
 * @returns {string} Encoded ID
 */
export function getArticleId(article) {
  const source = article.url || article.title || '';
  return encodeURIComponent(btoa(source).slice(0, 30));
}

/**
 * Decode an article ID back (for lookup)
 * @param {string} id - Encoded article ID
 * @returns {string} Decoded string
 */
export function decodeArticleId(id) {
  try {
    return atob(decodeURIComponent(id));
  } catch {
    return '';
  }
}

/**
 * Get a fallback image URL when no image is provided
 * @param {string|null} imageUrl - Original image URL
 * @returns {string} Valid image URL
 */
export function getImageUrl(imageUrl) {
  if (!imageUrl || imageUrl === 'null' || imageUrl === 'undefined') {
    return 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=800&q=80';
  }
  return imageUrl;
}

/**
 * Highlight search keywords within text by wrapping them in <mark> tags
 * @param {string} text - Source text
 * @param {string} query - Search query
 * @returns {string} HTML string with highlighted keywords
 */
export function highlightText(text, query) {
  if (!text || !query) return text || '';
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark class="search-highlight">$1</mark>');
}

/**
 * Generate share URLs
 * @param {string} url - Article URL
 * @param {string} title - Article title
 * @returns {object} Share URL map
 */
export function getShareUrls(url, title) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };
}

/**
 * Debounce a function call
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in ms
 * @returns {Function} Debounced function
 */
export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
