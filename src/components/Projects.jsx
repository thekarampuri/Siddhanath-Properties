import { motion } from 'framer-motion'
import { CONFIG, waLink } from '../config'
import { PinIcon, ArrowIcon, WhatsAppIcon } from './Icons'
import styles from './Projects.module.css'

const EASE = [0.16, 1, 0.3, 1]

export default function Projects() {
  return (
    <section className={`section-pad ${styles.projects}`} id="projects" aria-label="Our Projects">
      <div className="container">

        {/* Section Header */}
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="eyebrow">Landmark Portfolio</span>
            <h2 className={styles.title}>
              LAND DEVELOPMENTS.<br />
              <span className={styles.titleItalic}>Vast Spaces, Vastu Harmony.</span>
            </h2>
            <p className={styles.subtitle}>
              From delivered communities to our forthcoming ventures — our plotted developments 
              prioritize connectivity, uncompromised legal clarity, and lifelong value.
            </p>
          </motion.div>
        </div>

        {/* BPTP-Style Luxury Project Showcase */}
        <div className={styles.grid}>
          {CONFIG.projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const isSold = project.status === 'sold-out'

  const smoothScroll = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
  }

  return (
    <motion.article
      className={`${styles.card} glass-light`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.85, ease: EASE, delay: index * 0.18 }}
      whileHover={{ y: -8, transition: { duration: 0.35 } }}
    >
      {/* Cinematic Imagery Container */}
      <div className={styles.imageContainer}>
        <motion.img
          src={project.image}
          alt={project.name}
          className={styles.cardImage}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <div className={styles.imageOverlay} />

        {/* Status Badge */}
        <div className={styles.badgeWrapper}>
          <span className={isSold ? styles.badgeSold : styles.badgeUpcoming}>
            {isSold ? '✓ 100% SOLD OUT' : '✦ COMING SOON — REGISTER'}
          </span>
        </div>

        <div className={styles.roadPill}>
          <span>30M ARTERIAL ROAD TOUCH</span>
        </div>
      </div>

      {/* Card Body */}
      <div className={styles.cardBody}>
        <div className={styles.locationRow}>
          <PinIcon size={14} />
          <span>{project.location}</span>
        </div>

        <h3 className={styles.projectName}>{project.name}</h3>
        <p className={styles.projectSubtitle}>{project.subtitle}</p>

        <p className={styles.projectDesc}>{project.description}</p>

        <div className={styles.highlightBadge}>
          <span>{project.highlight}</span>
        </div>

        {/* Feature Pills */}
        {project.features && project.features.length > 0 && (
          <div className={styles.featureList}>
            {project.features.map((feat) => (
              <span key={feat} className={styles.featurePill}>
                ✦ {feat}
              </span>
            ))}
          </div>
        )}

        {/* Card Action */}
        <div className={styles.cardActionRow}>
          {isSold ? (
            <button
              onClick={() => smoothScroll('plot-explorer')}
              className={`btn btn-outline ${styles.cardBtn}`}
            >
              <span>Explore Master Plan</span>
              <ArrowIcon size={12} />
            </button>
          ) : (
            <a
              href={waLink(CONFIG.whatsapp.upcoming)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-gold ${styles.cardBtn}`}
            >
              <WhatsAppIcon size={16} />
              <span>Register Expression of Interest</span>
            </a>
          )}
        </div>

      </div>
    </motion.article>
  )
}
