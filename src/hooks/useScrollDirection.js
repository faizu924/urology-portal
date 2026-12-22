import { useState, useEffect, useRef } from 'react';

/**
 * Detects scroll direction with a 10px threshold to prevent flickering.
 * Returns 'top' on initial load or when at the very top,
 * 'down' when scrolling down, and 'up' when scrolling up.
 */
export function useScrollDirection() {
  const [navPosition, setNavPosition] = useState('top');
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY || 0;

      if (currentScrollY <= 10) {
        setNavPosition('top');
        lastScrollY.current = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY.current;
      if (Math.abs(diff) < 10) {
        return;
      }

      if (diff > 0) {
        setNavPosition('bottom');
      } else {
        setNavPosition('top');
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return navPosition;
}
