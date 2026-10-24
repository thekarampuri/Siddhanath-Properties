import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { PhoneIcon, WhatsAppIcon, ArrowIcon } from './Icons'
import styles from './Owners.module.css'

const EASE = [0.16, 1, 0.3, 1]

const LEADERSHIP = [
  {
    name: 'Rakesh Sanga',
    role: 'Director — Land Acquisition & Development',
    phone: '+91 99210 29149',
    rawPhone: '919921029149',
    bio: 'Guiding Siddhanath Properties with a forward-looking vision for Solapur’s urban growth. Spearheads strategic land selection, master planning, N.A.T.P. municipal approvals, and on-ground infrastructure execution before handover.',
    quote: '“We do not simply sell plots; we build vetted, lawful foundations where families and investors cultivate lasting wealth.”',
    experience: 'Over 15+ years in land planning & property execution',
    initials: 'RS',
  },
  {
    name: 'Umesh Sanga',
    role: 'Director — Legal Due Diligence & Sanga Bond Writer',
    phone: '+91 98501 60159',
    rawPhone: '9850160159',
    bio: 'Heads legal documentation and title verification. Bringing the trusted institutional lineage of Sanga Bond Writer, Solapur, ensuring that every plot deed, 7/12 extract, registry, and sale agreement is 100% dispute-free.',
    quote: '“Clear title is the soul of land ownership. When you hold a Siddhanath registry, you hold an unshakeable legal guarantee.”',
    experience: 'Decades of esteemed bond writing & registry expertise in Solapur',
    initials: 'US',
  },
]

export default function Owners() {
  return (
    <section className={`section-pad ${styles.owners}`} id="leadership" aria-label="Our Founders and Leadership">
      <div className="container">

        {/* Section Header */}
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="eyebrow">Vision &amp; Stewardship</span>
            <h2 className={styles.title}>
              THE PILLARS OF TRUST.<br />
              <span className={styles.titleItalic}>Guided by Heritage and Integrity.</span>
            </h2>
            <p className={styles.subtitle}>
              Siddhanath Properties is led directly by its founders — combining hands-on land development 
              with Solapur’s most revered property documentation heritage.
            </p>
          </motion.div>
        </div>

        {/* Owners 3D Grid */}
        <div className={styles.grid}>
          {LEADERSHIP.map((leader, idx) => (
            <motion.div
              key={leader.name}
              className={`${styles.ownerCard} glass-light`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: EASE, delay: idx * 0.16 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Executive Header Banner */}
              <div className={styles.cardHeader}>
                <div className={styles.avatarWrap}>
                  <div className={styles.avatarInitials}>{leader.initials}</div>
                  <div className={styles.avatarBorder} />
                </div>
                <div>
                  <span className={styles.cardEyebrow}>{leader.role}</span>
                  <h3 className={styles.cardName}>{leader.name}</h3>
                </div>
              </div>

              {/* Quote Block */}
              <blockquote className={styles.cardQuote}>
                {leader.quote}
              </blockquote>

              {/* Bio & Track Record */}
              <p className={styles.cardBio}>{leader.bio}</p>

              <div className={styles.cardExp}>
                <span className={styles.expIcon}>✦</span>
                <span>{leader.experience}</span>
              </div>

              {/* Direct Personal Connect Buttons */}
              <div className={styles.cardActions}>
                <a
                  href={`tel:${leader.rawPhone}`}
                  className={`btn btn-outline ${styles.callBtn}`}
                  title={`Call ${leader.name}`}
                >
                  <PhoneIcon size={14} />
                  <span>{leader.phone}</span>
                </a>

                <a
                  href={`https://wa.me/${leader.rawPhone}?text=${encodeURIComponent(`Hello ${leader.name}, I would like to consult with you directly regarding Siddhanath Properties.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waBtn}
                  title={`WhatsApp ${leader.name}`}
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp Direct</span>
                </a>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Institution Heritage Banner */}
        <motion.div
          className={`${styles.heritageBanner} glass-dark`}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        >
          <div className={styles.heritageContent}>
            <div className={styles.heritageIcon}>⚖️</div>
            <div>
              <h4 className={styles.heritageTitle}>The Sanga Bond Writer Heritage</h4>
              <p className={styles.heritageDesc}>
                Located at 1486, Daji Peth near Ram Mandir, Solapur. Renowned for drafting sale deeds, 
                power of attorney, gift deeds, partition agreements, and executing seamless property registrations.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className={`btn btn-gold ${styles.heritageBtn}`}
            onClick={(e) => {
              e.preventDefault()
              const el = document.getElementById('contact')
              if (el) {
                const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80
                window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
              }
            }}
          >
            <span>Consult Directors</span>
            <ArrowIcon size={12} />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
