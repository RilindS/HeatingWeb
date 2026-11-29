import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** On navigation: reset scroll instantly and move focus to <main> so keyboard/screen-reader users land on the new page. */
export default function RouteEffects() {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (first.current) {
      first.current = false;
      return;
    }
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
