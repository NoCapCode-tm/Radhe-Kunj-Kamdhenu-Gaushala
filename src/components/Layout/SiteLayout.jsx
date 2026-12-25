import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useBidirectionalGsap } from '../../hooks/useBidirectionalGsap.js';
import { registerSanctuaryWebMcpTools } from '../../utils/webMcpTools.js';
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import styles from './SiteLayout.module.css';

export function SiteLayout({ children }) {
  const { pathname, hash } = useLocation();
  const rootRef = useBidirectionalGsap(pathname);

  useEffect(() => {
    return registerSanctuaryWebMcpTools();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div ref={rootRef} className={styles.layout}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
