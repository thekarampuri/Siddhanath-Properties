import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOpts } from '../animations'
import styles from './Trust.module.css'

const PRINCIPLES = [
  {
    num: '01',
    title: 'N.A.T.P. Sanctioned',
    body: 'Every layout is legally converted and town-planning sanctioned. Zero ambiguous zoning, ready for nationalized bank loans.',
  },
  {
    num: '02',
    title: 'In-House Bond Writing',
    body: 'Backed by Sanga Bond Writer, Solapur. Complete document drafting from agreement to registration handled cleanly.',
  },
  {
    num: '03',
    title: 'On-Ground Delivery',
    body: 'Infrastructure delivered before handover: internal roads, electrification, drainage networks and demarcated plots.',
  },
]

export default function Trust() {
  return (
    <section className={`section-pad ${styles.trust}`} aria-label="Our Commitment to Trust">
      <div className="container">

        {/* Section Header */}
        <motion.div
          className="section-header"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
        >
          <motion.p variants={fadeUp} className="eyebrow" style={{ color: 'var(--c-gold)' }}>
            Integrity
          </motion.p>
          <motion.h2 variants={fadeUp} className={styles.heading}>
            Clear titles. Honest development.
          </motion.h2>
          <motion.p variants={fadeUp} className={styles.sub}>
            In land development, peace of mind comes from complete legal transparency and verifiable on-site progress.
          </motion.p>
        </motion.div>

        {/* 3 Principles Glass Cards */}
        <div className={styles.grid}>
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.num}
              className={`${styles.card} glass`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: i * 0.14 }}
              viewport={viewportOpts}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
            >
              <div className={styles.num}>{p.num}</div>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.body}>{p.body}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
