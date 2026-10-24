import { useState } from 'react'
import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { fadeUp, slideLeft, slideRight, stagger, viewportOpts } from '../animations'
import { WhatsAppIcon, PhoneIcon, MapPinIcon, MailIcon } from './Icons'
import styles from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: 'Yuvaraj Premium / Upcoming Plots',
    message: '',
  })
  const [status, setStatus] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      setStatus({ type: 'error', text: 'Please provide both your name and phone number.' })
      return
    }

    const text = `*New Website Enquiry*\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Interest:* ${form.interest}\n*Message:* ${form.message || 'None'}`
    const url = `https://wa.me/${CONFIG.whatsapp.primary}?text=${encodeURIComponent(text)}`
    
    setStatus({ type: 'success', text: 'Opening WhatsApp to send your enquiry...' })
    setTimeout(() => {
      window.open(url, '_blank')
    }, 400)
  }

  return (
    <section className={`section-pad ${styles.contact}`} id="contact" aria-label="Contact Us">
      <div className="container">
        <div className={styles.grid}>

          {/* Left Column: Office & Directors */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
            className={styles.infoCol}
          >
            <p className="eyebrow">Connect</p>
            <h2 className={styles.heading}>Direct, transparent conversations.</h2>
            <p className={styles.desc}>
              Visit our Solapur office, speak directly with our directors, or reach out on WhatsApp for immediate assistance.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <MapPinIcon size={18} />
                </div>
                <div>
                  <p className={styles.infoLabel}>Office Address</p>
                  <p className={styles.infoVal}>{CONFIG.company.address}</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <MailIcon size={18} />
                </div>
                <div>
                  <p className={styles.infoLabel}>Email Support</p>
                  <a href={`mailto:${CONFIG.company.email}`} className={styles.infoLink}>
                    {CONFIG.company.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Directors Cards */}
            <div className={styles.directors}>
              <p className={styles.directorsHeading}>Leadership & Contacts</p>
              <div className={styles.directorsGrid}>
                {CONFIG.contacts.map((c) => (
                  <motion.div
                    key={c.raw}
                    className={`${styles.directorCard} glass-light`}
                    whileHover={{ y: -3, transition: { duration: 0.25 } }}
                  >
                    <p className={styles.directorRole}>{c.role}</p>
                    <p className={styles.directorName}>{c.name}</p>
                    <div className={styles.directorActions}>
                      <a href={`tel:${c.raw}`} className={styles.directorActionBtn} title={`Call ${c.name}`}>
                        <PhoneIcon size={13} />
                        <span>{c.phone}</span>
                      </a>
                      <a
                        href={`https://wa.me/${c.raw}?text=${encodeURIComponent('Hello ' + c.name + ', I would like to enquire about Siddhanath Properties.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.directorWaBtn}
                        title={`Chat on WhatsApp with ${c.name}`}
                      >
                        <WhatsAppIcon size={14} />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphic Enquiry Form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOpts}
            className={`${styles.formCard} glass-light`}
          >
            <h3 className={styles.formTitle}>Send an enquiry</h3>
            <p className={styles.formSubtitle}>
              Fill in your details and connect instantly with our team via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="c-name">Full Name *</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="e.g. Anand Kulkarni"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="c-phone">Phone Number *</label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="c-interest">Area of Interest</label>
                <select
                  id="c-interest"
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                >
                  <option value="Yuvaraj Premium / Upcoming Plots">Upcoming Plotting Projects</option>
                  <option value="Bond Writing & Documentation">Bond Writing & Registry (Sanga Bond Writer)</option>
                  <option value="Land Advisory & Partnership">Land Advisory & Joint Ventures</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="c-msg">Message / Requirements (Optional)</label>
                <textarea
                  id="c-msg"
                  rows={3}
                  placeholder="Mention preferred plot size, location, or questions..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {status && (
                <div className={`${styles.status} ${styles[status.type]}`}>
                  {status.text}
                </div>
              )}

              <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                <WhatsAppIcon size={16} />
                Send via WhatsApp
              </button>

              <p className={styles.disclaimer}>
                We respect your privacy. No spam or unsolicited marketing calls.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
