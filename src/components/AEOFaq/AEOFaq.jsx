import { useState } from 'react';
import styles from './AEOFaq.module.css';

/**
 * Visible Q&A block paired with FAQPage JSON-LD in SEOHead.
 * All answers default open in initial SSR HTML so search engines, screen readers,
 * and AI answer agents index every answer without display:none occlusion.
 */
export function AEOFaq({
  faqs = [],
  heading = 'Frequently Asked Questions',
  kicker = 'Answers & Governance',
}) {
  const [collapsedIndices, setCollapsedIndices] = useState(() => new Set());

  if (!faqs || faqs.length === 0) return null;

  function toggleItem(idx) {
    setCollapsedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  }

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
            const isOpen = !collapsedIndices.has(idx);
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.question} className={styles.item} data-gsap="stagger-item">
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(idx)}
                >
                  <span className={styles.question}>{faq.question}</span>
                  <span className={styles.plus} aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div
                  id={panelId}
                  hidden={!isOpen}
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
