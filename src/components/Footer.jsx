import { CONFIG, waLink } from '../config'
import { WhatsAppIcon, ArrowIcon } from './Icons'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>

          {/* Brand info */}
          <div className={styles.brandCol}>
            <div className={styles.brandHeader}>
              <img
                src="/logo.jpeg"
                alt="Siddhanath Properties Emblem"
                className={styles.logo}
                width={48}
                height={48}
              />
              <div>
                <p className={styles.companyName}>{CONFIG.company.name}</p>
                <p className={styles.companyTagline}>{CONFIG.company.tagline}</p>
              </div>
            </div>

            <p className={styles.brandDesc}>
              Boutique plotted land development and legal document drafting in Solapur, Maharashtra. Ground-tested trust since {CONFIG.company.established}.
            </p>

            <div className={styles.goldLine} />
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <p className={styles.colTitle}>Navigation</p>
            <ul className={styles.linksList}>
              {CONFIG.nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={styles.link}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(item.href.replace('#', ''))
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Direct Contact */}
          <div className={styles.contactCol}>
            <p className={styles.colTitle}>Solapur Office</p>
            <p className={styles.address}>{CONFIG.company.address}</p>

            <div className={styles.phoneList}>
              {CONFIG.contacts.map((c) => (
                <div key={c.raw} className={styles.phoneItem}>
                  <span className={styles.phoneRole}>{c.role} ({c.name}):</span>
                  <a href={`tel:${c.raw}`} className={styles.phoneVal}>{c.phone}</a>
                </div>
              ))}
            </div>

            <a
              href={waLink(CONFIG.whatsapp.default)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${styles.footerWaBtn}`}
            >
              <WhatsAppIcon size={14} />
              WhatsApp Direct
            </a>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {CONFIG.company.name}. All rights reserved.
          </p>

          <button onClick={scrollToTop} className={styles.topBtn} title="Back to top">
            <span>Back to top</span>
            <div className={styles.upArrow}>↑</div>
          </button>
        </div>
      </div>
    </footer>
  )
}
