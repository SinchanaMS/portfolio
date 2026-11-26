import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll positions per history entry, so Back/Forward can return to them.
const positions = new Map<string, number>();

/**
 * Scroll behaviour for client-side navigation (BrowserRouter does not manage it):
 * - New page (PUSH/REPLACE): start at the top, or at `#section` if the URL has a hash.
 * - Back/Forward (POP): restore the position the user left that entry at.
 */
export function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentKey = useRef(location.key);

  // Take over from the browser so it doesn't fight the restoration below.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Continuously record where the user is on the current history entry.
  useEffect(() => {
    const record = () => positions.set(currentKey.current, window.scrollY);
    window.addEventListener('scroll', record, { passive: true });
    return () => window.removeEventListener('scroll', record);
  }, []);

  useEffect(() => {
    currentKey.current = location.key;

    // Wait a frame so the new route has rendered before scrolling.
    const frame = requestAnimationFrame(() => {
      if (navigationType === 'POP' && positions.has(location.key)) {
        window.scrollTo({ top: positions.get(location.key), left: 0, behavior: 'instant' });
        return;
      }

      if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
          return;
        }
      }

      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.key, location.hash, navigationType]);

  return null;
}
