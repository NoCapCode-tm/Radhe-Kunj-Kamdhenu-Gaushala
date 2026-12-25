import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import {
  COMPASSION_TIMELINE,
  IMPACT_STATS,
  SEVA_CAMPAIGNS,
  SEVA_CARDS,
} from '../data/siteContent.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { SanctuaryMedia } from '../components/SanctuaryMedia/SanctuaryMedia.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import styles from './HomePage.module.css';

export function HomePage() {
  const seo = PAGE_SEO.home;

  const programsItemListSchema = {
    '@type': 'ItemList',
    '@id': `${SITE_CONFIG.domain}/#seva-programs`,
    name: 'Radhe Kunj Kamdhenu Gaushala Daily Seva Programs',
    itemListElement: SEVA_CARDS.map((card, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: card.title,
      description: card.description,
      url: `${SITE_CONFIG.domain}${card.to}`,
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
        extraSchemas={[programsItemListSchema]}
      />

      {/* 1. HERO SECTION */}
      <section
        className={styles.hero}
        data-gsap="hero-section"
        aria-label="Radhe Kunj Kamdhenu Gaushala Hero"
      >
        <div className={styles.heroMediaWrap}>
          <SanctuaryMedia
            baseName="hero-gauseva"
            alt="Peaceful white Indian cow resting at golden hour inside Radhe Kunj Kamdhenu Gaushala sanctuary in Nathdwara, Rajasthan"
            objectPosition="center 32%"
            priority={true}
            placeholderTone="hero"
            imgClassName={styles.heroBgImg}
            className={styles.heroMedia}
          />
          <div className={styles.heroScrim} data-gsap="hero-bg" aria-hidden="true" />
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroWordmarkArea} data-gsap="hero-title-wrap">
            <h1 className={styles.heroWordmark} data-gsap="hero-title">
              GAUSEVA
              <span className="sr-only">
                {' '}
                — Radhe Kunj Kamdhenu Gaushala: Cow Rescue, Daily Fodder, Medical Care &amp;
                Lifelong Shelter in Nathdwara, Rajasthan
              </span>
            </h1>
          </div>

          <div className={styles.heroBottomBar}>
            <p className={styles.heroCaption} data-gsap="hero-item" data-aeo-answer>
              {SITE_CONFIG.tagline}
            </p>
            <p className={styles.heroGeoTag} data-gsap="hero-item">
              Cow welfare &bull; Nathdwara, Rajasthan
            </p>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION & OUR SEVA */}
      <section className={styles.introSection} aria-labelledby="intro-heading">
        <div className={styles.container}>
          <div className={styles.introHeader} data-gsap="reveal">
            <p className={styles.kicker}>Introduction</p>
            <h2 id="intro-heading" className={styles.introStatement} data-aeo-answer>
              We protect Gau Mata through rescue, nourishment, medical care and a lifelong promise
              of shelter.
            </h2>
            <p className={styles.introSubcopy}>
              Rooted in Indian tradition, Radhe Kunj brings devotees and caregivers together in
              quiet, compassionate service.
            </p>
          </div>

          <div className={styles.sevaHeader} data-gsap="reveal">
            <p className={styles.kicker}>Our seva</p>
            <h2 className={styles.sectionTitle}>Care, protection and dignity</h2>
            <p className={styles.sectionSubcopy}>
              Daily welfare programmes designed around the genuine needs of every cow.
            </p>
          </div>

          <div className={styles.sevaGrid} data-gsap="stagger-group">
            {SEVA_CARDS.map((card) => (
              <Link
                key={card.id}
                to={card.to}
                className={styles.sevaCard}
                data-gsap="stagger-item"
              >
                <div className={styles.sevaImageWrap}>
                  <SanctuaryMedia
                    baseName={card.imageBase}
                    alt={card.alt}
                    aspectRatio="1 / 1"
                    objectPosition={card.objectPosition}
                    placeholderTone="warm"
                    gsapParallax={true}
                    className={styles.sevaMedia}
                  />
                </div>
                <div className={styles.sevaCardBody}>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardDesc}>{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. IMPACT & SANCTUARY FAMILY ETHOS */}
      <section className={styles.impactSection} aria-labelledby="impact-heading">
        <div className={styles.container}>
          <div className={styles.impactGrid}>
            <div className={styles.impactLeft} data-gsap="reveal">
              <p id="impact-heading" className={styles.impactQuote} data-aeo-answer>
                Every act of seva helps an abandoned or injured cow return to safety. Here, every
                life is known, respected and cared for as family.
              </p>

              <div className={styles.statsRow} data-gsap="stagger-group">
                {IMPACT_STATS.map((stat) => (
                  <div key={stat.label} className={styles.statBlock} data-gsap="stagger-item">
                    <span
                      className={styles.statValue}
                      data-gsap="counter"
                      data-count-target={stat.value}
                      data-count-suffix={stat.suffix}
                    >
                      {stat.value.toLocaleString('en-US')}
                      {stat.suffix}
                    </span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.impactRight} data-gsap="reveal">
              <SanctuaryMedia
                baseName="impact-caregiver"
                alt="Dedicated sanctuary caregiver tending rescued cows inside Radhe Kunj Kamdhenu Gaushala enclosure"
                aspectRatio="5 / 4"
                objectPosition="center 24%"
                placeholderTone="warm"
                gsapParallax={true}
                className={styles.impactMedia}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR JOURNEY OF COMPASSION */}
      <section className={styles.journeySection} aria-labelledby="journey-heading">
        <div className={styles.container}>
          <div className={styles.journeyHeader} data-gsap="reveal">
            <p className={styles.kicker}>Serving with devotion, every day</p>
            <h2 id="journey-heading" className={styles.sectionTitle}>
              Our journey of compassion
            </h2>
          </div>

          <div className={styles.journeySplit}>
            <div className={styles.journeyMediaCol} data-gsap="reveal">
              <SanctuaryMedia
                baseName="journey-director"
                alt="Director embracing rescued calf and cattle with compassion at Radhe Kunj Kamdhenu Gaushala in Rajasthan"
                aspectRatio="16 / 10"
                objectPosition="center 28%"
                placeholderTone="warm"
                gsapParallax={true}
                className={styles.journeyMedia}
              />
            </div>

            <div className={styles.journeyCopyCol} data-gsap="stagger-group">
              <p className={styles.journeyPara} data-gsap="stagger-item" data-aeo-answer>
                Praveen Singh Chouhan and Yashpal Singh Chouhan serve as Directors of Radhe Kunj
                Kamdhenu Gaushala, a registered Section 8 not-for-profit company incorporated on 10
                August 2024 in Nathdwara, Rajsamand District, Rajasthan (CIN: {SITE_CONFIG.cin}).
              </p>
              <p className={styles.journeyPara} data-gsap="stagger-item">
                Through structured charitable operations, the foundation supports emergency cow
                rescue, clean shelter services, veterinary rehabilitation, and daily fodder seva.
                Verified governance details and statutory compliance updates are openly shared on our{' '}
                <Link to="/transparency" className={styles.inlineLink}>
                  Transparency portal
                </Link>
                .
              </p>
            </div>
          </div>

          <div className={styles.timelineRule} data-gsap="line" aria-hidden="true" />

          <div className={styles.timelineGrid} data-gsap="stagger-group">
            {COMPASSION_TIMELINE.map((milestone) => (
              <div key={milestone.marker} className={styles.timelineItem} data-gsap="stagger-item">
                <span className={styles.timelineMarker}>{milestone.marker}</span>
                <h3 className={styles.timelineTitle}>{milestone.title}</h3>
                <p className={styles.timelineDesc}>{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CURRENT SEVA CAMPAIGNS */}
      <section className={styles.campaignsSection} aria-labelledby="campaigns-heading">
        <div className={styles.container}>
          <div className={styles.campaignsHeader} data-gsap="reveal">
            <p className={styles.kicker}>Offer your support</p>
            <h2 id="campaigns-heading" className={styles.sectionTitle}>
              Current seva campaigns
            </h2>
          </div>

          <div className={styles.campaignsGrid} data-gsap="stagger-group">
            {SEVA_CAMPAIGNS.map((campaign) => (
              <Link
                key={campaign.id}
                to={campaign.to}
                className={styles.campaignCard}
                data-gsap="stagger-item"
              >
                <div className={styles.campaignImageWrap}>
                  <SanctuaryMedia
                    baseName={campaign.imageBase}
                    alt={campaign.alt}
                    aspectRatio="5 / 4"
                    objectPosition={campaign.objectPosition}
                    placeholderTone="warm"
                    gsapParallax={true}
                    className={styles.campaignMedia}
                  />
                </div>
                <div className={styles.campaignBody}>
                  <h3 className={styles.cardTitle}>{campaign.title}</h3>
                  <p className={styles.cardDesc}>{campaign.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VISIT THE GAUSHALA */}
      <section className={styles.visitSection} aria-labelledby="visit-heading">
        <div className={styles.container}>
          <div className={styles.visitRule} data-gsap="line" aria-hidden="true" />

          <div className={styles.visitGrid}>
            <div className={styles.visitLeft} data-gsap="bottom-reveal">
              <p className={styles.kicker}>Visit the Gaushala</p>
              <h2 id="visit-heading" className={styles.visitTitle}>
                Come experience
                <br />
                the calm of seva.
              </h2>
              <p className={styles.visitCopy}>
                Families, devotees and volunteers are welcome to visit our Nathdwara sanctuary,
                spend time with Gau Mata and participate in daily feeding.
              </p>
              <div className={styles.visitActions}>
                <Link to="/contact#visit" className={styles.visitBtn}>
                  Plan your visit
                </Link>
                <Link to="/transparency" className={styles.visitSecondaryBtn}>
                  Trust &amp; compliance
                </Link>
              </div>
            </div>

            <div className={styles.visitRight} data-gsap="stagger-group">
              <div className={styles.infoRow} data-gsap="stagger-item">
                <span className={styles.infoLabel}>Address</span>
                <div className={styles.infoValue}>
                  <span>{SITE_CONFIG.brandName}</span>
                  <span>{SITE_CONFIG.addressLine}</span>
                </div>
              </div>

              <div className={styles.infoRow} data-gsap="stagger-item">
                <span className={styles.infoLabel}>Visiting &amp; Rescue</span>
                <div className={styles.infoValue}>
                  <span>
                    {SITE_CONFIG.visitingHoursMorning} &bull; {SITE_CONFIG.visitingHoursEvening}
                  </span>
                  <span>{SITE_CONFIG.emergencyHours}</span>
                </div>
              </div>

              <div className={styles.infoRow} data-gsap="stagger-item">
                <span className={styles.infoLabel}>Contact</span>
                <div className={styles.infoValue}>
                  <a href={SITE_CONFIG.phoneHref} className={styles.infoLink}>
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a href={SITE_CONFIG.emailHref} className={styles.infoLink}>
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AEO DIRECT ANSWERS / FREQUENTLY ASKED QUESTIONS */}
      <AEOFaq faqs={seo.faqs} heading="Frequently Asked Questions" kicker="AEO · Quick Answers" />
    </>
  );
}
