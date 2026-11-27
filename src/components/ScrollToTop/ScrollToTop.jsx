import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Volta ao topo sempre que o caminho muda. */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
