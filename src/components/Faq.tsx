import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { faqIntro, faqs } from '../data/site';
import { MaskLines, Pill } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section section--ice faq" id="faq">
      <div className="container faq__inner">
        <div className="faq__left">
          <Pill index={faqIntro.index}>{faqIntro.eyebrow}</Pill>
          <MaskLines lines={faqIntro.title} className="faq__title" />
        </div>

        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className="faq-item" key={item.q} data-open={isOpen}>
                <button
                  type="button"
                  className="faq-item__head"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="faq-item__q">{item.q}</span>
                  <span className="faq-item__toggle" aria-hidden="true">
                    <span className="faq-item__bar" />
                    <span className="faq-item__bar faq-item__bar--v" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      className="faq-item__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.5, ease: EASE },
                        opacity: { duration: 0.3 },
                      }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="faq-item__a">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
