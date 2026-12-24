import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { HEADER_NAV_LINKS } from '../../data/siteContent.js';
import { SITE_CONFIG } from '../../data/seoConfig.js';
import { prefersReducedMotion } from '../../utils/gsapAnimations.js';
import { ArrowRightIcon, MenuIcon } from '../Icons/SanctuaryIcons.jsx';
import styles from './Navbar.module.css';

export function Navbar() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const drawerRef = useRef(null);

  const normalizedPath = pathname.replace(/\.html$/i, '') || '/';
  const isHome = normalizedPath === '/' || normalizedPath === '/index';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    if (isMenuOpen && drawerRef.current && !prefersReducedMotion()) {
      const links = drawerRef.current.querySelectorAll('[data-drawer-item]');
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
      gsap.fromTo(
        links,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.05, delay: 0.06, ease: 'power3.out' }
      );
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const useOverlayStyle = isHome && !isScrolled && !isMenuOpen;

  return (
    <>
      <header
        className={`${styles.header} ${useOverlayStyle ? styles.overlay : styles.solid}`}
      >
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} aria-label="Radhe Kunj Kamdhenu Gaushala Home">
            <span className={styles.brandTop}>{SITE_CONFIG.shortBrandTop}</span>
            <span className={styles.brandSub}>{SITE_CONFIG.shortBrandSub}</span>
          </Link>

          <nav aria-label="Primary Navigation" className={styles.centerNav}>
            {HEADER_NAV_LINKS.map((item) => {
              const active = normalizedPath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${styles.navLink} ${active ? styles.activeLink : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Link to="/donate" className={styles.donateBtn}>
              Donate now
            </Link>
            <Link to="/about" className={styles.storyBtn}>
              Our story
            </Link>
          </div>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <MenuIcon isOpen={isMenuOpen} />
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={drawerRef}
          className={styles.mobileDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className={styles.drawerInner}>
            <p className={styles.drawerKicker} data-drawer-item>
              RADHE KUNJ KAMDHENU GAUSHALA
            </p>
            <nav aria-label="Mobile Navigation Links" className={styles.drawerNav}>
              {[
                { label: 'Home', to: '/' },
                ...HEADER_NAV_LINKS,
                { label: 'Contact & Visit', to: '/contact' },
              ].map((item) => {
                const active = normalizedPath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                    data-drawer-item
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                );
              })}
            </nav>

            <div className={styles.drawerActions} data-drawer-item>
              <Link to="/donate" className={styles.drawerPrimaryBtn}>
                Donate now
              </Link>
              <Link to="/about" className={styles.drawerSecondaryBtn}>
                Our story
              </Link>
            </div>

            <div className={styles.drawerFooter} data-drawer-item>
              <span>24/7 Rescue Helpline: {SITE_CONFIG.phoneDisplay}</span>
              <span>{SITE_CONFIG.addressLine}</span>
              <span>CIN: {SITE_CONFIG.cin}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
