import { motion } from 'framer-motion'
import styles from './Marquee.module.css'

const BADGES = [
  'N.A.T.P. Sanctioned Layouts',
  '100% Clear Titles & Demarcated Plots',
  '30m Road Touch Connectivity',
  'In-House Sanga Bond Writer Registry',
  'Vastu-Compliant Master Planning',
  'Underground Drainage & LED Electrification',
  'Bank Loan Approved Developments',
  'Solapur Prime Growth Corridors',
]

export default function Marquee() {
  const repeated = [...BADGES, ...BADGES]

  return (
    <div className={styles.marqueeWrap} aria-hidden="true">
      <div className={styles.inner}>
        <motion.div
          className={styles.track}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        >
          {repeated.map((text, idx) => (
            <div key={idx} className={styles.item}>
              <span className={styles.diamond}>✦</span>
              <span className={styles.text}>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
