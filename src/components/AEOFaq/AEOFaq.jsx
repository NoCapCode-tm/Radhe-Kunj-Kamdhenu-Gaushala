import { useState } from 'react';
import styles from './AEOFaq.module.css';

export function AEOFaq({ faqs = [], heading = 'Frequently Asked Questions', kicker = 'Answers & Governance' }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div className={styles.header} data-gsap="reveal">
          <p className={styles.kicker}>{kicker}</p>
          <h2 id="faq-heading" className={styles.heading}>
            {heading}
          </h2>
        </div>

        <div className={styles.list} data-gsap="stagger-group">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.question} className={styles.item} data-gsap="stagger-item">
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span className={styles.question}>{faq.question}</span>
                  <span className={styles.plus} aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div
                  id={panelId}
                  className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ''}`}
                >
                  <p className={styles.answer} data-aeo-answer>
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
