import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import styles from './InnerPage.module.css';

export function NotFoundPage() {
  const seo = PAGE_SEO.notFound;

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        pageType={seo.pageType}
        noindex={true}
        breadcrumbs={seo.breadcrumbs}
      />

      <section className={styles.notFoundWrap} aria-label="Page Not Found">
        <div className={styles.container}>
          <div className={styles.notFoundBox} data-gsap="reveal">
            <p className={styles.kicker}>404 &bull; {SITE_CONFIG.brandName}</p>
            <h1 className={styles.notFoundDisplay}>Route not found in the sanctuary.</h1>
            <p className={styles.pageLead}>
              The link you visited does not exist. Return to our homepage, explore our cow rescue
              and medical care programs, inspect our MCA transparency records, or contact our 24/7
              helpline directly.
            </p>
            <div className={styles.heroActionRow}>
              <Link to="/" className={styles.primaryBtn}>
                Return Home
              </Link>
              <Link to="/programs" className={styles.secondaryBtn}>
                Our Work &amp; Seva
              </Link>
              <Link to="/transparency" className={styles.secondaryBtn}>
                Transparency &amp; CIN
              </Link>
              <Link to="/contact" className={styles.secondaryBtn}>
                Contact &amp; Emergency
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
