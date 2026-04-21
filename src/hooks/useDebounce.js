import { useState, useEffect } from 'react';

/**
 * Custom hook to debounce a rapidly changing value
 * @param {*} value - Value to debounce
 * @param {number} delay - Debounce delay in ms (default 400ms)
 * @returns {*} Debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
