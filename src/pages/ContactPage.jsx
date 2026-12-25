import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_SEO, SITE_CONFIG } from '../data/seoConfig.js';
import { SEOHead } from '../components/SEO/SEOHead.jsx';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.jsx';
import { AEOFaq } from '../components/AEOFaq/AEOFaq.jsx';
import styles from './InnerPage.module.css';

export function ContactPage() {
  const seo = PAGE_SEO.contact;
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Plan a Sanctuary Visit');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setStatusMessage('Please complete your name, phone/email, and inquiry message.');
      return;
    }

    setStatusMessage(
      `Thank you, ${name.trim()}. Your "${topic}" message is ready. For immediate rescue dispatch or urgent visit confirmation, please call ${SITE_CONFIG.phoneDisplay} (24/7) or email ${SITE_CONFIG.email}.`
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
      />

      <section className={styles.heroBandLight}>
        <div className={styles.container}>
          <Breadcrumb items={seo.breadcrumbs} />
          <p className={styles.kicker} data-gsap="reveal">
            24/7 Rescue &amp; Sanctuary Visits
          </p>
          <h1 className={styles.pageTitle} data-gsap="reveal">
            Come experience the calm of seva.
          </h1>
          <p className={styles.pageLead} data-gsap="reveal" data-aeo-answer>
            Reach Radhe Kunj Kamdhenu Gaushala in Nathdwara, Rajsamand District, Rajasthan for
            round-the-clock emergency cow rescue, sanctuary visits, volunteering, or official trust
            documentation.
          </p>
        </div>
      </section>

      <section id="visit" className={styles.bandWhite}>
        <div className={styles.container}>
          <div className={styles.splitGridStart}>
            <div className={styles.copyStack} data-gsap="stagger-group">
              <p className={styles.kicker} data-gsap="stagger-item">
                Direct Channels
              </p>
              <h2 className={styles.sectionHeading} data-gsap="stagger-item">
                Nathdwara Sanctuary &amp; Emergency Desk
              </h2>

              <div className={styles.kvTable} data-gsap="stagger-item">
                <div className={styles.kvRow}>
                  <span className={styles.kvLabel}>Registered Address</span>
                  <div className={styles.kvValueWrap}>
                    <span className={styles.kvValue}>{SITE_CONFIG.brandName}</span>
                    <span className={styles.kvNote}>{SITE_CONFIG.addressLine}</span>
                  </div>
                </div>

                <div className={styles.kvRow}>
                  <span className={styles.kvLabel}>24/7 Emergency Helpline</span>
                  <div className={styles.kvValueWrap}>
                    <a href={SITE_CONFIG.phoneHref} className={styles.kvValue}>
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <span className={styles.kvNote}>{SITE_CONFIG.emergencyHours}</span>
                  </div>
                </div>

                <div className={styles.kvRow}>
                  <span className={styles.kvLabel}>Official Email</span>
                  <div className={styles.kvValueWrap}>
                    <a href={SITE_CONFIG.emailHref} className={styles.kvValue}>
                      {SITE_CONFIG.email}
                    </a>
                    <span className={styles.kvNote}>
                      For document requests, seva coordination, and volunteer visits
                    </span>
                  </div>
                </div>

                <div className={styles.kvRow}>
                  <span className={styles.kvLabel}>Sanctuary Visiting Hours</span>
                  <div className={styles.kvValueWrap}>
                    <span className={styles.kvValue}>
                      Morning: {SITE_CONFIG.visitingHoursMorning} &middot; Evening:{' '}
                      {SITE_CONFIG.visitingHoursEvening}
                    </span>
                    <span className={styles.kvNote}>
                      Families, devotees, and volunteers welcome daily
                    </span>
                  </div>
                </div>

                <div className={styles.kvRow}>
                  <span className={styles.kvLabel}>Corporate Identity</span>
                  <div className={styles.kvValueWrap}>
                    <span className={styles.kvValue}>CIN: {SITE_CONFIG.cin}</span>
                    <Link to="/transparency" className={styles.kvNote} style={{ textDecoration: 'underline' }}>
                      Inspect Transparency &amp; MCA Verification &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.formCard} data-gsap="reveal">
              <form
                className={styles.formStack}
                onSubmit={handleSubmit}
                aria-label="Send Sanctuary Visit or Document Request Inquiry"
              >
                <h3 className={styles.cardTitle}>Send a Sanctuary Message</h3>
                <p className={styles.cardText}>
                  Plan a visit, volunteer for daily fodder seva, or request incorporation records.
                  For active injured-cow emergencies, call {SITE_CONFIG.phoneDisplay} immediately.
                </p>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-topic" className={styles.fieldLabel}>
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={styles.fieldSelect}
                  >
                    <option value="Plan a Sanctuary Visit">Plan a Sanctuary Visit</option>
                    <option value="Volunteer / Daily Fodder Seva">Volunteer / Daily Fodder Seva</option>
                    <option value="Donation & Receipt Query">Donation &amp; Receipt Query</option>
                    <option value="Urgent Document Request">Urgent Document Request</option>
                    <option value="CSR / Institutional Partnership">CSR / Institutional Partnership</option>
                  </select>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-name" className={styles.fieldLabel}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.fieldInput}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-info" className={styles.fieldLabel}>
                    Phone Number or Email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    placeholder="+91 ... or email@example.com"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className={styles.fieldInput}
                    required
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-message" className={styles.fieldLabel}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Share preferred visit dates, group size, or details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={styles.fieldTextarea}
                    required
                  />
                </div>

                <div className={styles.heroActionRow}>
                  <button type="submit" className={styles.primaryBtn}>
                    Send Message
                  </button>
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(topic)}`}
                    className={styles.secondaryBtn}
                  >
                    Email Directly
                  </a>
                </div>

                {statusMessage ? (
                  <p className={styles.statusNotice} role="status" aria-live="polite">
                    {statusMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <AEOFaq faqs={seo.faqs} heading="Contact & Rescue Guidance" />
    </>
  );
}
