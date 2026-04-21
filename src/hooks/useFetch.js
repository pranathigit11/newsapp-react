import { useState, useEffect, useCallback } from 'react';

/**
 * Generic async data fetching hook with loading, error, and retry
 * @param {Function} fetchFn - Async function that returns data
 * @param {Array} deps - Dependency array to re-trigger fetch
 * @param {boolean} enabled - Whether to fetch immediately (default true)
 * @returns {{ data, loading, error, refetch }}
 */
export function useFetch(fetchFn, deps = [], enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (enabled) {
      execute();
    }
  }, [execute, enabled]);

  return { data, loading, error, refetch: execute };
}
