import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '../../data/siteContent.js';
import { SITE_CONFIG } from '../../data/seoConfig.js';
import { smoothScrollTo } from '../../utils/gsapAnimations.js';
import { ArrowUpIcon } from '../Icons/SanctuaryIcons.jsx';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner} data-gsap="bottom-reveal">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brandTitle}>
              {SITE_CONFIG.brandName}
            </Link>
            <p className={styles.brandDesc}>
              {SITE_CONFIG.trustSubtitle}. Supporting rescue operations, shelter, medical care, and
              animal welfare in Rajasthan, India.
            </p>
            <p className={styles.cinBadge}>CIN: {SITE_CONFIG.cin}</p>
          </div>

          <nav aria-label="Quick Links" className={styles.col}>
            <p className={styles.colHeading}>Quick Links</p>
            <div className={styles.linkList}>
              {FOOTER_COLUMNS.quickLinks.map((item) => (
                <Link key={item.to} to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Programs" className={styles.col}>
            <p className={styles.colHeading}>Programs</p>
            <div className={styles.linkList}>
              {FOOTER_COLUMNS.programs.map((item) => (
                <Link key={item.to} to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Certifications" className={styles.col}>
            <p className={styles.colHeading}>Certifications</p>
            <div className={styles.linkList}>
              {FOOTER_COLUMNS.certifications.map((item) => (
                <Link key={item.to} to={item.to} className={styles.link}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className={styles.col}>
            <p className={styles.colHeading}>Contact Info</p>
            <div className={styles.contactStack}>
              <p className={styles.contactText}>{SITE_CONFIG.addressLine}</p>
              <a href={SITE_CONFIG.phoneHref} className={styles.link}>
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a href={SITE_CONFIG.emailHref} className={styles.link}>
                {SITE_CONFIG.email}
              </a>
              <p className={styles.contactMeta}>{SITE_CONFIG.emergencyHours}</p>
            </div>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved. CIN: {SITE_CONFIG.cin}
          </p>

          <div className={styles.bottomLinks}>
            <Link to="/contact" className={styles.legalLink}>
              Contact
            </Link>
            <Link to="/transparency" className={styles.legalLink}>
              Trust Information
            </Link>
            <Link to="/privacy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={styles.legalLink}>
              Terms of Service
            </Link>
            <Link to="/refund" className={styles.legalLink}>
              Refund Policy
            </Link>
            <button
              type="button"
              onClick={() => smoothScrollTo(0, 0.95)}
              className={styles.backToTop}
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUpIcon size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
