import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { CONFIG, waLink } from '../config'
import { WhatsAppIcon, ArrowIcon } from './Icons'
import styles from './Hero.module.css'

const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Scroll animations
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Mouse 3D Tilt for Interactive Hologram Card
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 180 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), springConfig)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  const smoothScroll = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} id="home" ref={containerRef} aria-label="Hero — Siddhanath Properties">
      
      {/* 3D Background with Parallax Scale & Elevation Grid Overlay */}
      <motion.div className={styles.bgWrap} style={{ scale: bgScale, y: bgY }}>
        <img
          src="/3d plot.jpg"
          alt="Yuvaraj Premium 3D Plot Layout"
          className={styles.bgImage}
          fetchpriority="high"
        />
        <div className={styles.overlayGradient} />
        <div className={styles.blueprintGrid} />
      </motion.div>

      {/* Main Content Area */}
      <motion.div className={`container ${styles.container}`} style={{ opacity, y: textY }}>
        <div className={styles.heroGrid}>

          {/* Left Column: Monumental Headline & Narrative */}
          <div className={styles.textColumn}>
            
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              className={styles.eyebrowWrap}
            >
              <span className="eyebrow">Solapur Prime Land Development</span>
              <span className={styles.coordTag}>17.6599° N, 75.9064° E</span>
            </motion.div>

            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            >
              CRAFTING<br />
              <span className={styles.goldTitle}>LANDMARKS.</span><br />
              <em className={styles.serifEm}>Own Your Horizon.</em>
            </motion.h1>

            <motion.p
              className={styles.description}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              Master-planned open plot communities and trusted legal bond drafting. 
              Delivered with uncompromised N.A.T.P. sanctioning, vastu-oriented layout designs, 
              and on-ground infrastructure before handover.
            </motion.p>

            <motion.div
              className={styles.ctaGroup}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.65 }}
            >
              <button
                onClick={() => smoothScroll('plot-explorer')}
                className={`btn btn-gold ${styles.primaryCta}`}
              >
                <span>Explore Master Layout</span>
                <ArrowIcon size={14} />
              </button>

              <a
                href={waLink(CONFIG.whatsapp.default)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-outline-light ${styles.secondaryCta}`}
              >
                <WhatsAppIcon size={16} />
                <span>Enquire via WhatsApp</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: 3D Holographic Interactive Land Blueprint Card */}
          <div className={styles.cardColumn}>
            <motion.div
              className={styles.perspectiveWrap}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
            >
              <motion.div
                className={`${styles.card3d} glass-dark`}
                style={{ rotateX, rotateY }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* 3D Glass Gloss Reflection */}
                <div className={styles.cardGloss} />

                {/* Top Blueprint Badge */}
                <div className={styles.cardHeader}>
                  <div className={styles.pulseDot}>
                    <span className={styles.pulseRing} />
                    <span className={styles.pulseCore} />
                  </div>
                  <span className={styles.headerLabel}>FEATURED DEVELOPMENT</span>
                  <span className={styles.statusPill}>100% SOLD</span>
                </div>

                {/* Card Title */}
                <h3 className={styles.cardProjectTitle}>Yuvaraj Premium</h3>
                <p className={styles.cardLocation}>Kumbhari–Hotagi Road, Solapur</p>

                {/* Interactive Blueprint Mini-Plot Matrix */}
                <div className={styles.plotMatrix}>
                  <div className={styles.matrixGrid}>
                    {[
                      { no: '01', status: 'sold', dim: '1,500 sq.ft' },
                      { no: '02', status: 'sold', dim: '1,800 sq.ft' },
                      { no: '03', status: 'sold', dim: '2,200 sq.ft' },
                      { no: '04', status: 'sold', dim: '1,650 sq.ft' },
                      { no: '05', status: 'sold', dim: '2,000 sq.ft' },
                      { no: '06', status: 'sold', dim: '2,400 sq.ft' },
                    ].map((p) => (
                      <div key={p.no} className={styles.miniPlot}>
                        <span className={styles.miniPlotNo}>PL-{p.no}</span>
                        <span className={styles.miniPlotStatus}>Delivered</span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.roadIndicator}>
                    <span>30m WIDE MAIN ROAD TOUCH</span>
                  </div>
                </div>

                {/* Quick Spec Tags */}
                <div className={styles.specList}>
                  <div className={styles.specItem}>
                    <span className={styles.specVal}>N.A.T.P.</span>
                    <span className={styles.specName}>Sanctioned</span>
                  </div>
                  <div className={styles.specDivider} />
                  <div className={styles.specItem}>
                    <span className={styles.specVal}>800m</span>
                    <span className={styles.specName}>Akkalkot Hwy</span>
                  </div>
                  <div className={styles.specDivider} />
                  <div className={styles.specItem}>
                    <span className={styles.specVal}>Vastu</span>
                    <span className={styles.specName}>Compliant</span>
                  </div>
                </div>

                {/* Card Footer Call to Action */}
                <div className={styles.cardFooter}>
                  <button
                    onClick={() => smoothScroll('projects')}
                    className={styles.cardFooterBtn}
                  >
                    <span>View Project Dossier</span>
                    <ArrowIcon size={12} />
                  </button>
                </div>

              </motion.div>
            </motion.div>
          </div>

        </div>
      </motion.div>

      {/* Floating Bottom Coordinates Bar */}
      <motion.div
        className={`${styles.bottomBar} glass`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.9, ease: EASE }}
      >
        <div className="container">
          <div className={styles.bottomBarContent}>
            <div className={styles.bottomBarItem}>
              <span className={styles.barLabel}>Legal Heritage</span>
              <span className={styles.barVal}>In-House Sanga Bond Writer</span>
            </div>
            <div className={styles.bottomBarDivider} />
            <div className={styles.bottomBarItem}>
              <span className={styles.barLabel}>Title Clarity</span>
              <span className={styles.barVal}>100% Clear Title Verification</span>
            </div>
            <div className={styles.bottomBarDivider} />
            <div className={styles.bottomBarItem}>
              <span className={styles.barLabel}>Upcoming Layout</span>
              <span className={styles.barVal}>Solapur Region • Register Phase II</span>
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  )
}
