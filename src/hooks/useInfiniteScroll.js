import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for infinite scroll using IntersectionObserver
 * @param {Function} callback - Function to call when sentinel is visible
 * @param {boolean} hasMore - Whether more items can be loaded
 * @param {boolean} loading - Whether data is currently loading
 * @returns {React.RefObject} Ref to attach to the sentinel element
 */
export function useInfiniteScroll(callback, hasMore, loading) {
  const sentinelRef = useRef(null);
  const callbackRef = useRef(callback);

  // Keep callback ref updated
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const handleObserve = useCallback((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && hasMore && !loading) {
      callbackRef.current();
    }
  }, [hasMore, loading]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(handleObserve, {
      root: null,
      rootMargin: '200px',
      threshold: 0,
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleObserve]);

  return sentinelRef;
}
