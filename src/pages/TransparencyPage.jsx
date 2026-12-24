import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { TRANSPARENCY_DATA } from '../data/siteContent.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import { CheckIcon } from '../components/Icons/SanctuaryIcons.jsx';
import styles from './InnerPage.module.css';

export function TransparencyPage() {
  const seo = PAGE_SEO.transparency;

  const complianceSchema = {
    '@type': 'ItemList',
    '@id': `${SITE_CONFIG.domain}/transparency#compliance`,
    name: 'Radhe Kunj Kamdhenu Gaushala Statutory Certifications & Transparency Status',
    itemListElement: TRANSPARENCY_DATA.certifications.map((cert, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${cert.title} (${cert.status})`,
      description: cert.subtitle,
      url: `${SITE_CONFIG.domain}/transparency#${cert.id}`,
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
        extraSchemas={[complianceSchema]}
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            Trust Information &amp; Governance
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Transparency &amp; Legal Documentation
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            Building trust through openness and accountability. Every statutory filing, director
            record, donation usage commitment, and verification pathway is published clearly below.
          </p>
        </div>
      </section>

      {/* Legal Registration Details */}
      <section id="registration" className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.splitGridStart}>
            <div className={styles.copyStack} data-gsap="reveal">
              <p className={styles.kicker}>Statutory Profile</p>
              <h2 className={styles.sectionHeading}>Legal Registration Details</h2>
              <p>
                {SITE_CONFIG.brandName} operates as a {SITE_CONFIG.entityType}{' '}
                ({SITE_CONFIG.actReference}).
              </p>
              <div className={styles.cardBoxStone}>
                <span className={styles.cardIndex}>OBJECTIVES</span>
                <ul className={styles.checkList}>
                  {TRANSPARENCY_DATA.objectives.map((objective) => (
                    <li key={objective} className={styles.checkListItem}>
                      <CheckIcon size={14} className={styles.checkIcon} />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.kvTable} data-gsap="stagger-group">
              {TRANSPARENCY_DATA.legalDetails.map((row) => (
                <div key={row.label} className={styles.kvRow} data-gsap="stagger-item">
                  <span className={styles.kvLabel}>{row.label}</span>
                  <div className={styles.kvValueWrap}>
                    <span className={styles.kvValue}>{row.value}</span>
                    {row.note ? <span className={styles.kvNote}>{row.note}</span> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className={`${styles.bandStone} ${styles.bandBorderTop}`}>
        <div className={styles.container}>
          <p className={styles.kicker} data-gsap="reveal">
            Regulatory Status
          </p>
          <h2 className={styles.sectionHeading} data-gsap="reveal">
            Certifications &amp; Compliance
          </h2>

          <div className={styles.threeColGrid} data-gsap="stagger-group">
            {TRANSPARENCY_DATA.certifications.map((cert) => {
              const badgeClass =
                cert.tone === 'active'
                  ? styles.statusActive
                  : cert.tone === 'pending'
                    ? styles.statusPending
                    : styles.statusNeutral;
              const anchorId = cert.id === 'registration' ? 'mca-registration' : cert.id;

              return (
                <article
                  key={cert.id}
                  id={anchorId}
                  className={styles.cardBox}
                  data-gsap="stagger-item"
                >
                  <span className={`${styles.statusPill} ${badgeClass}`}>
                    {cert.tone === 'active' ? <CheckIcon size={12} /> : null}
                    <span>{cert.status}</span>
                  </span>
                  <h3 className={styles.cardTitle}>{cert.title}</h3>
                  <p className={styles.cardText}>{cert.subtitle}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Financial Transparency & Verification */}
      <section className={`${styles.bandWhite} ${styles.bandBorderTop}`}>
        <div className={styles.container}>
          <p className={styles.kicker} data-gsap="reveal">
            Financial Integrity
          </p>
          <h2 className={styles.sectionHeading} data-gsap="reveal">
            Financial Transparency
          </h2>

          <div className={styles.twoColGrid} data-gsap="stagger-group">
            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <span className={styles.cardIndex}>DONATION USAGE COMMITMENT</span>
              <h3 className={styles.cardTitle}>
                We are committed to using donations responsibly and transparently
              </h3>
              <ul className={styles.checkList}>
                {TRANSPARENCY_DATA.donationUsage.map((item) => (
                  <li key={item} className={styles.checkListItem}>
                    <CheckIcon size={14} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <span className={styles.cardIndex}>PLANNED REPORTING</span>
              <h3 className={styles.cardTitle}>As our operations grow, we will publish</h3>
              <ul className={styles.checkList}>
                {TRANSPARENCY_DATA.plannedReporting.map((item) => (
                  <li key={item} className={styles.checkListItem}>
                    <CheckIcon size={14} className={styles.checkIcon} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <span className={styles.cardIndex}>VERIFICATION</span>
              <h3 className={styles.cardTitle}>Donors and stakeholders can verify registration</h3>
              <ul className={styles.checkList}>
                <li className={styles.checkListItem}>
                  <CheckIcon size={14} className={styles.checkIcon} />
                  <span>
                    <strong>MCA Portal:</strong> Search CIN {SITE_CONFIG.cin}
                  </span>
                </li>
                <li className={styles.checkListItem}>
                  <CheckIcon size={14} className={styles.checkIcon} />
                  <span>
                    <strong>Office Visit:</strong> Nathdwara, Rajsamand, Rajasthan
                  </span>
                </li>
              </ul>
            </div>

            <div className={styles.cardBoxStone} data-gsap="stagger-item">
              <span className={styles.cardIndex}>PUBLIC DOCUMENTS</span>
              <h3 className={styles.cardTitle}>Statutory Filings &amp; Document Access</h3>
              <p className={styles.cardText}>
                Official incorporation documents, certificates, and compliance filings will be made
                available for download as they are compiled and receive necessary approvals.
              </p>
              <p className={styles.cardText}>
                For urgent document requests, please contact us directly at{' '}
                <a href={SITE_CONFIG.emailHref} style={{ textDecoration: 'underline' }}>
                  {SITE_CONFIG.email}
                </a>{' '}
                or{' '}
                <a href={SITE_CONFIG.phoneHref} style={{ textDecoration: 'underline' }}>
                  {SITE_CONFIG.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <p className={styles.kicker} data-gsap="reveal">
            Governance Ethics
          </p>
          <h2 className={styles.sectionHeading} data-gsap="reveal">
            Our Commitment to You
          </h2>

          <div className={styles.fourColGrid} data-gsap="stagger-group">
            {TRANSPARENCY_DATA.commitments.map((commitment) => (
              <div key={commitment.title} className={styles.cardBox} data-gsap="stagger-item">
                <span className={`${styles.statusPill} ${styles.statusActive}`}>
                  <CheckIcon size={12} />
                  <span>Verified Standard</span>
                </span>
                <h3 className={styles.cardTitle}>{commitment.title}</h3>
                <p className={styles.cardText}>{commitment.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <div className={styles.cardBoxStone} data-gsap="reveal">
            <h2 className={styles.cardTitle}>Questions About Our Work?</h2>
            <p className={styles.cardText}>
              We&rsquo;re happy to provide any additional information you need.
            </p>
            <Link to="/contact" className={styles.primaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <AEOFaq faqs={seo.faqs} heading="Verification & Compliance FAQ" />
    </>
  );
}
