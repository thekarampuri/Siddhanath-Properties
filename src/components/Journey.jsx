import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { fadeUp, slideLeft, slideRight, stagger, viewportOpts } from '../animations'
import styles from './Journey.module.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Journey() {
  return (
    <section className={`section-pad ${styles.journey}`} aria-label="Our Journey">
      <div className="container">
        <div className={styles.grid}>

          {/* Text + Timeline */}
          <div>
            <motion.div
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOpts}
              className="section-header"
            >
              <motion.p variants={fadeUp} className="eyebrow">Our Journey</motion.p>
              <motion.h2 variants={fadeUp}>Milestones built on trust.</motion.h2>
              <motion.p variants={fadeUp} style={{ color: 'var(--c-muted)', marginTop: '0.75rem' }}>
                A timeline of our growth as a Solapur land developer.
              </motion.p>
            </motion.div>

            <div className={styles.timeline}>
              {CONFIG.milestones.map((m, i) => (
                <motion.div
                  key={m.title}
                  className={styles.item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.1 }}
                  viewport={viewportOpts}
                >
                  <span className={styles.dot} aria-hidden="true" />
                  <div>
                    <p className={styles.year}>{m.year}</p>
                    <h3 className={styles.title}>{m.title}</h3>
                    <p className={styles.desc}>{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sticky image */}
          <motion.div
            className={styles.imageWrap}
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
          >
            {/* PLACEHOLDER: Replace with site aerial or development photograph */}
            <img
              src="/3d plot.jpg"
              alt="Aerial view of Yuvaraj Premium plotted layout"
              className={styles.image}
              width={580} height={780}
              loading="lazy"
            />
            {/* Glassmorphism card floating over image */}
            <motion.div
              className={`${styles.glassCard} glass`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: EASE }}
              viewport={viewportOpts}
            >
              <p className={styles.glassTitle}>Yuvaraj Premium</p>
              <p className={styles.glassSub}>Kumbhari–Hotagi Road · Solapur</p>
              <p className={styles.glassBadge}>✓ Fully Sold Out</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
