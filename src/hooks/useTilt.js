import { useCallback } from 'react';

/**
 * Custom hook for mouse-based 3D tilt effect on cards
 * Returns event handlers to attach to a card element
 * @param {number} maxTilt - Maximum tilt angle in degrees (default 8)
 * @returns {{ onMouseMove, onMouseLeave }} Event handlers
 */
export function useTilt(maxTilt = 8) {
  const onMouseMove = useCallback((e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation based on mouse position relative to center
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    el.style.transition = 'transform 0.1s ease';
  }, [maxTilt]);

  const onMouseLeave = useCallback((e) => {
    const el = e.currentTarget;
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    el.style.transition = 'transform 0.4s var(--ease-out)';
  }, []);

  return { onMouseMove, onMouseLeave };
}
