import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { SEVA_CAMPAIGNS, TRANSPARENCY_DATA } from '../data/siteContent.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { SanctuaryMedia } from '../components/SanctuaryMedia/SanctuaryMedia.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import { CheckIcon } from '../components/Icons/SanctuaryIcons.jsx';
import styles from './InnerPage.module.css';

export function DonatePage() {
  const seo = PAGE_SEO.donate;
  const [searchParams] = useSearchParams();
  const [selectedCampaignId, setSelectedCampaignId] = useState(SEVA_CAMPAIGNS[0].id);
  const [donorName, setDonorName] = useState('');
  const [donorContact, setDonorContact] = useState('');
  const [pledgeAmount, setPledgeAmount] = useState('2100');
  const [pledgeNote, setPledgeNote] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  useEffect(() => {
    const campaignParam = searchParams.get('campaign');
    if (campaignParam && SEVA_CAMPAIGNS.some((c) => c.id === campaignParam)) {
      setSelectedCampaignId(campaignParam);
    }
  }, [searchParams]);

  const activeCampaign =
    SEVA_CAMPAIGNS.find((c) => c.id === selectedCampaignId) || SEVA_CAMPAIGNS[0];

  const donateSchema = {
    '@type': 'DonateAction',
    '@id': `${SITE_CONFIG.domain}/donate#action`,
    name: 'Support Cow Welfare at Radhe Kunj Kamdhenu Gaushala',
    recipient: { '@id': `${SITE_CONFIG.domain}/#organization` },
  };

  function handleSubmit(e) {
    e.preventDefault();
    if (!donorName.trim() || !donorContact.trim()) {
      setSubmittedMessage('Please provide your name and phone/email so our team can share official receipt details.');
      return;
    }

    const numericAmount = Number(pledgeAmount) || 0;
    const receiptLine =
      numericAmount > 500
        ? 'Your contribution qualifies for a detailed official donation receipt (issued for contributions above ₹500).'
        : 'Thank you for supporting daily Gau Mata seva.';

    setSubmittedMessage(
      `Seva pledge prepared for "${activeCampaign.title}" (₹${numericAmount.toLocaleString('en-IN')}). Please contact ${SITE_CONFIG.phoneDisplay} or email ${SITE_CONFIG.email} for direct Trust transfer verification. ${receiptLine}`
    );
  }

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
        extraSchemas={[donateSchema]}
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            Offer Your Support
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Every contribution sustains shelter, fodder and healing.
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            100% of contributions support animal care, shelter operations, and emergency cow welfare
            in Nathdwara, Rajasthan&mdash;with full Section 8 registration transparency (CIN:{' '}
            {SITE_CONFIG.cin}).
          </p>
        </div>
      </section>

      <section className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.threeColGrid} data-gsap="stagger-group">
            {SEVA_CAMPAIGNS.map((campaign) => {
              const isSelected = campaign.id === selectedCampaignId;
              return (
                <div key={campaign.id} className={styles.cardBoxStone} data-gsap="stagger-item">
                  <SanctuaryMedia
                    baseName={campaign.imageBase}
                    alt={campaign.alt}
                    aspectRatio="5 / 4"
                    objectPosition={campaign.objectPosition}
                    placeholderTone="warm"
                    gsapParallax={true}
                  />
                  <span className={styles.cardIndex}>
                    {campaign.cadence} &bull; {campaign.suggestedAmount}
                  </span>
                  <h2 className={styles.cardTitle}>{campaign.title}</h2>
                  <p className={styles.cardText}>{campaign.description}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCampaignId(campaign.id);
                      const cleanNum = campaign.suggestedAmount.replace(/[^\d]/g, '');
                      if (cleanNum) setPledgeAmount(cleanNum);
                    }}
                    className={isSelected ? styles.primaryBtn : styles.secondaryBtn}
                  >
                    {isSelected ? 'Selected Seva' : 'Select This Seva'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className={styles.rule} data-gsap="line" aria-hidden="true" />

          <div className={styles.splitGridStart}>
            <div className={styles.copyStack} data-gsap="reveal">
              <p className={styles.kicker}>Donation Usage Commitment</p>
              <h2 className={styles.sectionHeading}>Responsible &amp; open stewardship</h2>
              <ul className={styles.checkList}>
                {TRANSPARENCY_DATA.donationUsage.map((point) => (
                  <li key={point} className={styles.checkListItem}>
                    <CheckIcon size={14} className={styles.checkIcon} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.cardText}>
                Note on Tax Exemption: Our 80G Certificate is currently marked{' '}
                <strong>Application in Process</strong> and CSR Compliance is{' '}
                <strong>Under Review</strong>. We provide verifiable Section 8 records for every
                donor on our{' '}
                <Link to="/transparency" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                  Transparency portal
                </Link>
                .
              </p>
            </div>

            <div className={styles.formCard} data-gsap="reveal">
              <form
                className={styles.formStack}
                onSubmit={handleSubmit}
                aria-label="Coordinate Seva Donation Receipt Request"
              >
                <h3 className={styles.cardTitle}>Coordinate Your Seva Contribution</h3>
                <p className={styles.cardText}>
                  To ensure authentic verification and immediate receipt issuance above ₹500, share
                  your preferred seva below or call {SITE_CONFIG.phoneDisplay}.
                </p>

                <div className={styles.fieldGroup}>
                  <label htmlFor="seva-campaign-select" className={styles.fieldLabel}>
                    Selected Seva Program
                  </label>
                  <select
                    id="seva-campaign-select"
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className={styles.fieldSelect}
                  >
                    {SEVA_CAMPAIGNS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.suggestedAmount})
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="pledge-amount" className={styles.fieldLabel}>
                    Contribution Amount (INR)
                  </label>
                  <input
                    id="pledge-amount"
                    type="number"
                    min="100"
                    step="100"
                    value={pledgeAmount}
                    onChange={(e) => setPledgeAmount(e.target.value)}
                    className={styles.fieldInput}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="donor-name" className={styles.fieldLabel}>
                    Full Name
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    placeholder="Your full name"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className={styles.fieldInput}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="donor-contact" className={styles.fieldLabel}>
                    Phone or Email for Receipt Coordination
                  </label>
                  <input
                    id="donor-contact"
                    type="text"
                    placeholder="+91 ... or email@domain.com"
                    value={donorContact}
                    onChange={(e) => setDonorContact(e.target.value)}
                    className={styles.fieldInput}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="pledge-note" className={styles.fieldLabel}>
                    Dedication or Seva Note (Optional)
                  </label>
                  <textarea
                    id="pledge-note"
                    placeholder="Any family occasion, Sankalp, or in-kind fodder coordination details"
                    value={pledgeNote}
                    onChange={(e) => setPledgeNote(e.target.value)}
                    className={styles.fieldTextarea}
                  />
                </div>

                <button type="submit" className={styles.primaryBtn}>
                  Prepare Seva Receipt Request
                </button>

                {submittedMessage ? (
                  <p className={styles.statusNotice} role="status" aria-live="polite">
                    {submittedMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <AEOFaq faqs={seo.faqs} heading="Donation & Receipt Questions" />
    </>
  );
}
