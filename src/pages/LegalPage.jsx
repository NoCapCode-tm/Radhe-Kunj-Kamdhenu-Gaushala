import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import styles from './InnerPage.module.css';

const POLICY_DOCUMENTS = {
  privacy: {
    seoKey: 'privacy',
    kicker: 'Trust Governance · Privacy',
    heading: 'Privacy Policy',
    lead: `Radhe Kunj Kamdhenu Gaushala respects the privacy of every donor, sanctuary visitor, volunteer, and rescue caller.`,
    sections: [
      {
        title: '1. Information We Collect',
        body: 'When you contact our sanctuary by phone (+91 8279211383), email (kamdhenugaushala09@gmail.com), or through on-site inquiry forms, we collect only details voluntarily provided by you—such as your name, contact phone number, email address, visit preference, and receipt billing particulars where applicable.',
      },
      {
        title: '2. Purpose & Receipt Compliance',
        body: `Information shared for contributions above ₹500 is used solely to prepare detailed official donation receipts, maintain statutory Section 8 accounting records (CIN: ${SITE_CONFIG.cin}), and respond to emergency cow rescue or document inquiries.`,
      },
      {
        title: '3. Zero Sale or Commercial Sharing',
        body: 'Radhe Kunj Kamdhenu Gaushala never sells, rents, or trades supporter contact details with commercial entities or third-party marketers. Records are disclosed only when strictly required under Indian corporate or tax regulations.',
      },
      {
        title: '4. Data Access & Removal Requests',
        body: `You may request review, correction, or deletion of personal inquiry records at any time by writing to ${SITE_CONFIG.email} or contacting our registered office in ${SITE_CONFIG.addressLine}.`,
      },
    ],
  },
  terms: {
    seoKey: 'terms',
    kicker: 'Trust Governance · Terms',
    heading: 'Terms of Service',
    lead: `Guidelines governing public website use, sanctuary visits, and charitable coordination with ${SITE_CONFIG.brandName}.`,
    sections: [
      {
        title: '1. Organizational Status',
        body: `${SITE_CONFIG.brandName} is a ${SITE_CONFIG.entityType} (${SITE_CONFIG.actReference}), incorporated on ${SITE_CONFIG.incorporationDisplay} with CIN ${SITE_CONFIG.cin}, operating from ${SITE_CONFIG.addressLine}.`,
      },
      {
        title: '2. Sanctuary Visit Conduct',
        body: 'Visitors and volunteers are welcome during designated hours (7:00–11:00 AM and 4:00–6:30 PM). All visitors agree to respect resident cows’ rest, follow caretaker safety guidance near quarantined or recovering animals, and refrain from feeding unapproved or packaged food.',
      },
      {
        title: '3. Accuracy & Transparency Statements',
        body: 'We publish truthful updates regarding our active MCA Registration, ROC Annual Filings, and pending 80G / CSR review status. Emergency dispatch timelines depend on terrain and medical team availability across Rajsamand District.',
      },
      {
        title: '4. Governing Jurisdiction',
        body: 'These terms are governed by the laws of India, with jurisdiction in Rajasthan courts where applicable.',
      },
    ],
  },
  refund: {
    seoKey: 'refund',
    kicker: 'Trust Governance · Contributions',
    heading: 'Donation & Refund Policy',
    lead: `Our transparent commitment covering voluntary contributions, official receipts, and erroneous transaction resolutions.`,
    sections: [
      {
        title: '1. Voluntary Charitable Contributions',
        body: '100% of donations received by Radhe Kunj Kamdhenu Gaushala are allocated toward cow rescue, shelter operations, daily green/dry fodder, and veterinary treatment.',
      },
      {
        title: '2. Detailed Receipts (₹500+)',
        body: 'Detailed receipts are issued for all verified contributions above ₹500. Please note that our 80G Certificate is currently marked "Application in Process" and will not be claimed as approved until officially issued.',
      },
      {
        title: '3. Duplicate or Erroneous Transfers',
        body: `Voluntary charitable donations used immediately for fodder and medical care are ordinarily non-refundable. However, if a donor experiences an unintended duplicate transfer or technical payment error, please write to ${SITE_CONFIG.email} or call ${SITE_CONFIG.phoneDisplay} within 7 calendar days with transaction proof for prompt verification and resolution.`,
      },
    ],
  },
};

export function LegalPage({ policyKey = 'privacy' }) {
  const doc = POLICY_DOCUMENTS[policyKey] || POLICY_DOCUMENTS.privacy;
  const seo = PAGE_SEO[doc.seoKey];

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        pageType={seo.pageType}
        breadcrumbs={seo.breadcrumbs}
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            {doc.kicker}
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            {doc.heading}
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            {doc.lead}
          </p>
          <p className={styles.cardText} data-gsap="reveal">
            Last verified &amp; updated: {SITE_CONFIG.lastUpdated} &bull; CIN: {SITE_CONFIG.cin}
          </p>
        </div>
      </section>

      <section className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.twoColGrid} data-gsap="stagger-group">
            {doc.sections.map((section) => (
              <article key={section.title} className={styles.cardBoxStone} data-gsap="stagger-item">
                <h2 className={styles.cardTitle}>{section.title}</h2>
                <p className={styles.cardText}>{section.body}</p>
              </article>
            ))}
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <div className={styles.heroActionRow} data-gsap="reveal">
            <Link to="/transparency" className={styles.primaryBtn}>
              View Full Transparency Documentation
            </Link>
            <Link to="/contact" className={styles.secondaryBtn}>
              Contact Sanctuary Office
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
