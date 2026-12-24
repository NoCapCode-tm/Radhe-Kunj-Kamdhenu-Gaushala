import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { COMPASSION_TIMELINE, TRANSPARENCY_DATA } from '../data/siteContent.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { SanctuaryMedia } from '../components/SanctuaryMedia/SanctuaryMedia.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import { CheckIcon } from '../components/Icons/SanctuaryIcons.jsx';
import styles from './InnerPage.module.css';

export function AboutPage() {
  const seo = PAGE_SEO.about;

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
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            Our Story &amp; Stewardship
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Compassion, structured with accountability.
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            Radhe Kunj Kamdhenu Gaushala protects abandoned, injured, and elderly cows in
            Nathdwara, Rajsamand District, Rajasthan through daily care, emergency medical rescue,
            and transparent Section 8 governance.
          </p>
        </div>
      </section>

      <section className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.splitGrid}>
            <div data-gsap="reveal">
              <SanctuaryMedia
                baseName="journey-director"
                alt="Sanctuary leader caring affectionately for rescued cattle at Radhe Kunj Kamdhenu Gaushala"
                aspectRatio="4 / 3"
                objectPosition="center 25%"
                placeholderTone="warm"
                gsapParallax={true}
              />
            </div>

            <div className={styles.copyStack} data-gsap="stagger-group">
              <p className={styles.kicker} data-gsap="stagger-item">
                Rooted in Rajasthan
              </p>
              <h2 className={styles.sectionHeading} data-gsap="stagger-item">
                Every life treated as family.
              </h2>
              <p data-gsap="stagger-item">
                Operating in Nathdwara, Rajsamand District, Rajasthan, Radhe Kunj Kamdhenu Gaushala
                brings caretakers, veterinary practitioners, families, and devotees together around a
                singular purpose: providing lifelong shelter, nutritious fodder, and medical dignity
                to vulnerable cattle.
              </p>
              <p data-gsap="stagger-item">
                Incorporated on {SITE_CONFIG.incorporationDisplay} as a{' '}
                {SITE_CONFIG.entityType} ({SITE_CONFIG.actReference}), our work pairs traditional
                devotion with verifiable corporate governance under CIN{' '}
                <strong>{SITE_CONFIG.cin}</strong>.
              </p>
              <div className={styles.heroActionRow} data-gsap="stagger-item">
                <Link to="/programs" className={styles.primaryBtn}>
                  Explore Our Programs
                </Link>
                <Link to="/transparency" className={styles.secondaryBtn}>
                  View Legal &amp; Compliance
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <div className={styles.twoColGrid} data-gsap="stagger-group">
            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <p className={styles.cardIndex}>BOARD OF DIRECTORS</p>
              <h3 className={styles.cardTitle}>Leadership &amp; Stewardship</h3>
              <ul className={styles.checkList}>
                {SITE_CONFIG.directors.map((director) => (
                  <li key={director.name} className={styles.checkListItem}>
                    <CheckIcon size={14} className={styles.checkIcon} />
                    <span>
                      <strong>{director.name}</strong> &mdash; {director.role}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <p className={styles.cardIndex}>STATUTORY OBJECTIVES</p>
              <h3 className={styles.cardTitle}>Mandate Under Section 8</h3>
              <ul className={styles.checkList}>
                {TRANSPARENCY_DATA.objectives.map((obj) => (
                  <li key={obj} className={styles.checkListItem}>
                    <CheckIcon size={14} className={styles.checkIcon} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.bandStone}>
        <div className={styles.container}>
          <p className={styles.kicker} data-gsap="reveal">
            Evolution of Seva
          </p>
          <h2 className={styles.sectionHeading} data-gsap="reveal">
            Key milestones in our sanctuary
          </h2>

          <div className={styles.fourColGrid} data-gsap="stagger-group">
            {COMPASSION_TIMELINE.map((item) => (
              <div key={item.marker} className={styles.cardBox} data-gsap="stagger-item">
                <span className={styles.cardIndex}>{item.marker}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AEOFaq faqs={seo.faqs} heading="About Radhe Kunj" />
    </>
  );
}
