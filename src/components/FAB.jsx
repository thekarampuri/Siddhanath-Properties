import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG, waLink } from '../config'
import { useScrolled } from '../hooks'
import { WhatsAppIcon } from './Icons'
import styles from './FAB.module.css'

export default function FAB() {
  const isScrolled = useScrolled(250)

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.a
          href={waLink(CONFIG.whatsapp.default)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.fab}
          aria-label="Chat with Siddhanath Properties on WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.08, y: -3 }}
          whileTap={{ scale: 0.94 }}
        >
          <span className={styles.pulse} aria-hidden="true" />
          <WhatsAppIcon size={24} />
          <span className={styles.tooltip}>Chat on WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
