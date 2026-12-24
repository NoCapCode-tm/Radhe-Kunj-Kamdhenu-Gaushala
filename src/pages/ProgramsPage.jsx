import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { PROGRAM_DETAILS } from '../data/siteContent.js';
import { smoothScrollTo } from '../utils/gsapAnimations.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { SanctuaryMedia } from '../components/SanctuaryMedia/SanctuaryMedia.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import { CheckIcon } from '../components/Icons/SanctuaryIcons.jsx';
import styles from './InnerPage.module.css';

export function ProgramsPage() {
  const seo = PAGE_SEO.programs;

  const serviceListSchema = {
    '@type': 'ItemList',
    '@id': `${SITE_CONFIG.domain}/programs#catalog`,
    name: 'Radhe Kunj Kamdhenu Gaushala Welfare Programs',
    itemListElement: PROGRAM_DETAILS.map((prog, index) => ({
      '@type': 'Service',
      position: index + 1,
      name: prog.title,
      description: prog.description,
      provider: { '@id': `${SITE_CONFIG.domain}/#organization` },
      areaServed: 'Nathdwara, Rajsamand District, Rajasthan, India',
    })),
  };

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        pageType={seo.pageType}
        breadcrumbs={seo.breadcrumbs}
        faqs={seo.faqs}
        extraSchemas={[serviceListSchema]}
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            Our Seva Programs
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Care, protection and dignity in daily action.
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            Every program at Radhe Kunj Kamdhenu Gaushala is designed around the practical survival
            and lifelong comfort of rescued cows&mdash;from emergency dispatch to daily fodder and
            patient medical recovery.
          </p>
        </div>
      </section>

      <section className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.anchorBar} data-gsap="reveal" aria-label="Program quick jumps">
            {PROGRAM_DETAILS.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => smoothScrollTo(`#${prog.id}`, 0.9)}
                className={styles.anchorPill}
              >
                {prog.index} &middot; {prog.title}
              </button>
            ))}
          </div>

          <div className={styles.programList}>
            {PROGRAM_DETAILS.map((prog) => (
              <article
                key={prog.id}
                id={prog.id}
                className={styles.programItem}
                data-gsap="reveal"
              >
                <div className={styles.copyStack}>
                  <span className={styles.cardIndex}>PROGRAM {prog.index}</span>
                  <h2 className={styles.sectionHeading}>{prog.title}</h2>
                  <p className={styles.sectionSubtext}>{prog.subtitle}</p>
                  <p data-aeo-answer>{prog.description}</p>
                  <ul className={styles.checkList}>
                    {prog.highlights.map((item) => (
                      <li key={item} className={styles.checkListItem}>
                        <CheckIcon size={14} className={styles.checkIcon} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.heroActionRow}>
                    <Link to="/donate" className={styles.primaryBtn}>
                      Support This Seva
                    </Link>
                    {prog.id === 'emergency' ? (
                      <a href={SITE_CONFIG.phoneHref} className={styles.secondaryBtn}>
                        Call 24/7: {SITE_CONFIG.phoneDisplay}
                      </a>
                    ) : null}
                  </div>
                </div>

                <div>
                  <SanctuaryMedia
                    baseName={prog.imageBase}
                    alt={`${prog.title} at Radhe Kunj Kamdhenu Gaushala in Nathdwara, Rajasthan`}
                    aspectRatio="4 / 3"
                    objectPosition="center 26%"
                    placeholderTone="warm"
                    gsapParallax={true}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AEOFaq faqs={seo.faqs} heading="Programs & Emergency Rescue Questions" />
    </>
  );
}
