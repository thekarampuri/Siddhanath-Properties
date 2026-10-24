import { motion } from 'framer-motion'
import { fadeUp, slideLeft, slideRight, stagger, viewportOpts } from '../animations'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={`section-pad ${styles.about}`} id="about" aria-label="About Siddhanath Properties">
      <div className="container">
        <div className={styles.grid}>

          {/* ── Text column ── */}
          <motion.div
            className={styles.text}
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
          >
            <motion.p variants={fadeUp} className="eyebrow">Who We Are</motion.p>

            <motion.h2 variants={fadeUp} className={styles.heading}>
              A boutique land developer rooted in Solapur.
            </motion.h2>

            <motion.blockquote variants={fadeUp} className={styles.pull}>
              "We believe land ownership should be straightforward, honest and lasting."
            </motion.blockquote>

            <motion.p variants={fadeUp} className={styles.body}>
              Siddhanath Properties is a family-run builder and developer dedicated to creating
              well-planned, legally clear plotting projects in and around Solapur. Every project
              carries the same commitment — transparent documentation, quality infrastructure and
              a layout you can be proud to own.
            </motion.p>

            <motion.p variants={fadeUp} className={styles.body} style={{ marginTop: '1rem' }}>
              Alongside development work, <strong>Sanga Bond Writer</strong> provides professional
              property documentation and bond-writing services, making the entire land-ownership
              journey simpler for our clients.
            </motion.p>

            <motion.span variants={fadeUp} className="gold-line" />

            <motion.p variants={fadeUp} className={styles.address}>
              1486, Daji Peth, Near Ram Mandir &amp; Sanga Bond Writer, Solapur – 413005
            </motion.p>
          </motion.div>

          {/* ── Image column ── */}
          <motion.div
            className={styles.imageWrap}
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
          >
            {/* Glassmorphism label overlay */}
            <div className={styles.imageInner}>
              {/* PLACEHOLDER: replace with professional site/office photo */}
              <img
                src="/file.png"
                alt="Yuvaraj Premium project entrance gate, developed by Siddhanath Properties"
                className={styles.mainImg}
                width={580} height={730}
                loading="lazy"
              />
              <motion.div
                className={`${styles.glassLabel} glass`}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.22,1,0.36,1] }}
                viewport={viewportOpts}
              >
                <span className={styles.glassLabelTop}>Yuvaraj Premium</span>
                <span className={styles.glassLabelSub}>Solapur — Sold Out</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
