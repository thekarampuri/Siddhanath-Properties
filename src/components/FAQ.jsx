import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '../config'
import { fadeUp, stagger, viewportOpts } from '../animations'
import styles from './FAQ.module.css'

const EASE = [0.22, 1, 0.36, 1]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0) // First open by default

  const toggle = (i) => {
    setOpenIdx(openIdx === i ? null : i)
  }

  return (
    <section className={`section-pad ${styles.faq}`} aria-label="Frequently Asked Questions">
      <div className="container">
        <div className={styles.wrapper}>

          {/* Section Header */}
          <motion.div
            className="section-header"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
          >
            <motion.p variants={fadeUp} className="eyebrow">Clarity</motion.p>
            <motion.h2 variants={fadeUp} className={styles.heading}>
              Frequently asked questions.
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.sub}>
              Clear answers regarding layout approvals, buying procedure, and documentation services.
            </motion.p>
          </motion.div>

          {/* Accordion items */}
          <div className={styles.accordion}>
            {CONFIG.faqs.map((faq, idx) => {
              const isOpen = openIdx === idx
              return (
                <motion.div
                  key={idx}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: idx * 0.08 }}
                  viewport={viewportOpts}
                >
                  <button
                    className={styles.trigger}
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    id={`faq-btn-${idx}`}
                  >
                    <span className={styles.question}>{faq.q}</span>
                    <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} aria-hidden="true">
                      <span className={styles.hLine} />
                      <span className={styles.vLine} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`faq-btn-${idx}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className={styles.contentWrap}
                      >
                        <p className={styles.answer}>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
