import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { GALLERY_ITEMS } from '../data/siteContent.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { SanctuaryMedia } from '../components/SanctuaryMedia/SanctuaryMedia.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import styles from './InnerPage.module.css';

const GALLERY_CATEGORIES = [
  'All',
  'Sanctuary & Shelter',
  'Rescue & Care',
  'Fodder Seva',
  'Medical Care',
  'Community & Devotees',
];

export function GalleryPage() {
  const seo = PAGE_SEO.gallery;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const gallerySchema = {
    '@type': 'ImageGallery',
    '@id': `${SITE_CONFIG.domain}/gallery#collection`,
    name: 'Radhe Kunj Kamdhenu Gaushala Sanctuary Gallery',
    description: seo.description,
    about: { '@id': `${SITE_CONFIG.domain}/#organization` },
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
        extraSchemas={[gallerySchema]}
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            Visual Chronicle
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Life inside the Nathdwara sanctuary.
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            Quiet mornings of fodder seva, attentive medical rounds, and sunlit grazing yards
            across Radhe Kunj Kamdhenu Gaushala in Rajsamand District, Rajasthan.
          </p>
        </div>
      </section>

      <section className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.anchorBar} data-gsap="reveal" role="tablist" aria-label="Gallery category filter">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`${styles.anchorPill} ${
                  activeCategory === category ? styles.anchorPillActive : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.galleryGrid} data-gsap="stagger-group">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className={styles.galleryCard}
                data-gsap="stagger-item"
              >
                <SanctuaryMedia
                  baseName={item.imageBase}
                  alt={item.title}
                  aspectRatio={item.aspectRatio}
                  objectPosition="center 25%"
                  placeholderTone="warm"
                  gsapParallax={true}
                  className={styles.galleryMedia}
                />
                <span className={styles.cardIndex}>{item.category}</span>
                <h2 className={styles.cardTitle}>{item.title}</h2>
                <p className={styles.cardText}>{item.caption}</p>
              </button>
            ))}
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <div className={styles.heroActionRow} data-gsap="reveal">
            <Link to="/contact#visit" className={styles.primaryBtn}>
              Schedule an In-Person Visit
            </Link>
            <Link to="/donate" className={styles.secondaryBtn}>
              Support Daily Seva
            </Link>
          </div>
        </div>
      </section>

      {selectedItem ? (
        <div
          className={styles.galleryModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <div className={styles.galleryModalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.galleryModalHead}>
              <div>
                <span className={styles.cardIndex}>{selectedItem.category}</span>
                <h3 className={styles.cardTitle}>{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className={styles.secondaryBtn}
              >
                Close
              </button>
            </div>
            <SanctuaryMedia
              baseName={selectedItem.imageBase}
              alt={selectedItem.title}
              aspectRatio="16 / 10"
              objectPosition="center 25%"
              placeholderTone="warm"
            />
            <p className={styles.cardText}>{selectedItem.caption}</p>
          </div>
        </div>
      ) : null}

      <AEOFaq faqs={seo.faqs} heading="Sanctuary Visits & Gallery Questions" />
    </>
  );
}
