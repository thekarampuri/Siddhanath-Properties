import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG, waLink } from '../config'
import { useScrolled, useScrollDir } from '../hooks'
import { WhatsAppIcon } from './Icons'
import styles from './Navbar.module.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const scrolled = useScrolled(60)
  const dir      = useScrollDir()
  const hidden   = dir === 'down'
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Close menu on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Active section tracking
  useEffect(() => {
    const ids = ['home', 'projects', 'about', 'services', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  function handleNavClick(href) {
    setOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* ── Navbar bar ── */}
      <motion.header
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.35, ease: EASE }}
        role="banner"
      >
        <div className={`container ${styles.inner}`}>
          {/* Brand */}
          <a href="#home" className={styles.brand} onClick={() => handleNavClick('#home')} aria-label="Siddhanath Properties — Home">
            <img src="/logo.jpeg" alt="Siddhanath Properties" className={styles.logo} width={150} height={42} />
          </a>

          {/* Desktop nav */}
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {CONFIG.nav.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                className={`${styles.navLink} ${active === href.replace('#','') ? styles.activeLink : ''}`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={waLink(CONFIG.whatsapp.default)}
            target="_blank" rel="noopener noreferrer"
            className={`btn btn-primary ${styles.cta}`}
          >
            <WhatsAppIcon size={15} />
            Enquire on WhatsApp
          </a>

          {/* Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 6.5 : 0 }} transition={{ duration: 0.3, ease: EASE }} />
            <motion.span animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }} transition={{ duration: 0.2 }} />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -6.5 : 0 }} transition={{ duration: 0.3, ease: EASE }} />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Overlay Menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav aria-label="Mobile navigation">
              <ul className={styles.overlayLinks}>
                {CONFIG.nav.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.07, duration: 0.55, ease: EASE }}
                  >
                    <a
                      href={href}
                      className={styles.overlayLink}
                      onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className={styles.overlayDivider}
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
            >
              <a
                href={waLink(CONFIG.whatsapp.default)}
                target="_blank" rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() => setOpen(false)}
              >
                <WhatsAppIcon size={15} />
                Enquire on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
