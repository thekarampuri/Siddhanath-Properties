import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { fadeUp, stagger, viewportOpts } from '../animations'
import { GridIcon, PenIcon, MapIcon, ArrowIcon } from './Icons'
import styles from './Services.module.css'

const ICONS = {
  plotting: <GridIcon />,
  bond: <PenIcon />,
  advisory: <MapIcon />,
}

export default function Services() {
  return (
    <section className={`section-pad ${styles.services}`} id="services" aria-label="Our Services">
      <div className="container">

        {/* Section Header */}
        <motion.div
          className="section-header"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOpts}
        >
          <motion.p variants={fadeUp} className="eyebrow">Expertise</motion.p>
          <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
            Specialized land solutions.
          </motion.h2>
          <motion.p variants={fadeUp} className={styles.sectionSubtitle}>
            From layout sanctioning to legal bond writing, comprehensive advisory for land buyers and partners.
          </motion.p>
        </motion.div>

        {/* Services Grid with Glass Cards */}
        <div className={styles.grid}>
          {CONFIG.services.map((svc, idx) => (
            <motion.div
              key={svc.id}
              className={`${styles.card} glass-light`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: idx * 0.12 }}
              viewport={viewportOpts}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
            >
              <div className={styles.iconWrap}>
                {ICONS[svc.id] || <GridIcon />}
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{svc.title}</h3>
                <p className={styles.cardDesc}>{svc.desc}</p>
              </div>

              <div className={styles.cardFooter}>
                <a
                  href="#contact"
                  className={styles.cardLink}
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.getElementById('contact')
                    if (el) {
                      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76
                      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
                    }
                  }}
                >
                  <span>Enquire service</span>
                  <ArrowIcon size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
