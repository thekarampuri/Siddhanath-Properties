import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG, waLink } from '../config'
import { PinIcon, WhatsAppIcon, ArrowIcon } from './Icons'
import styles from './PlotExplorer.module.css'

const EASE = [0.16, 1, 0.3, 1]

// Land Plotting Layout Data
const PLOTS = [
  { id: '01', size: '1,500 sq.ft', dim: "30' × 50'", facing: 'East (Ishanya)', status: 'Sold Out', phase: 'Yuvaraj', road: '30m Touch' },
  { id: '02', size: '1,500 sq.ft', dim: "30' × 50'", facing: 'East', status: 'Sold Out', phase: 'Yuvaraj', road: '30m Touch' },
  { id: '03', size: '1,800 sq.ft', dim: "36' × 50'", facing: 'North (Kuber)', status: 'Sold Out', phase: 'Yuvaraj', road: 'Internal 9m' },
  { id: '04', size: '2,000 sq.ft', dim: "40' × 50'", facing: 'North', status: 'Sold Out', phase: 'Yuvaraj', road: 'Internal 9m' },
  { id: '05', size: '2,400 sq.ft', dim: "40' × 60'", facing: 'North-East', status: 'Sold Out', phase: 'Yuvaraj', road: 'Corner Plot' },
  { id: '06', size: '1,650 sq.ft', dim: "33' × 50'", facing: 'East', status: 'Sold Out', phase: 'Yuvaraj', road: 'Internal 9m' },
  { id: '07', size: '1,800 sq.ft', dim: "36' × 50'", facing: 'North', status: 'Upcoming Phase II', phase: 'New Venture', road: '30m Planned' },
  { id: '08', size: '2,100 sq.ft', dim: "42' × 50'", facing: 'East', status: 'Upcoming Phase II', phase: 'New Venture', road: 'Park Facing' },
  { id: '09', size: '1,500 sq.ft', dim: "30' × 50'", facing: 'North', status: 'Upcoming Phase II', phase: 'New Venture', road: 'Internal 9m' },
  { id: '10', size: '2,500 sq.ft', dim: "50' × 50'", facing: 'East-Corner', status: 'Upcoming Phase II', phase: 'New Venture', road: 'Main Entrance' },
  { id: '11', size: '1,800 sq.ft', dim: "36' × 50'", facing: 'North', status: 'Upcoming Phase II', phase: 'New Venture', road: 'Internal 9m' },
  { id: '12', size: '2,200 sq.ft', dim: "44' × 50'", facing: 'East', status: 'Upcoming Phase II', phase: 'New Venture', road: 'Park Facing' },
]

export default function PlotExplorer() {
  const [selectedPlot, setSelectedPlot] = useState(PLOTS[6]) // Default to upcoming Phase II plot
  const [filter, setFilter] = useState('all') // all, sold, upcoming

  const filteredPlots = PLOTS.filter((p) => {
    if (filter === 'sold') return p.status === 'Sold Out'
    if (filter === 'upcoming') return p.status.includes('Upcoming')
    return true
  })

  return (
    <section className={`section-pad ${styles.explorer} blueprint-grid`} id="plot-explorer" aria-label="Interactive Master Plot Layout">
      <div className="container">

        {/* Section Header */}
        <div className={styles.headerRow}>
          <div>
            <span className="eyebrow">Interactive Blueprint</span>
            <h2 className={styles.title}>
              MASTER PLOT LAYOUT.<br />
              <span className={styles.titleHighlight}>Engineered for Prosperity.</span>
            </h2>
            <p className={styles.subtitle}>
              Explore our vastu-aligned plotted layout. Every parcel features N.A.T.P. approvals, 
              distinct demarcations, individual 7/12 readiness, and integrated civic infrastructure.
            </p>
          </div>

          {/* Compass & Technical Badge */}
          <div className={styles.techBadge}>
            <div className={styles.compass}>
              <span className={styles.north}>N</span>
              <div className={styles.compassNeedle} />
            </div>
            <div className={styles.techInfo}>
              <span className={styles.techCoords}>17°39'35.6"N 75°54'23.0"E</span>
              <span className={styles.techStatus}>VASTU-COMPLIANT GRID</span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className={styles.filterBar}>
          <div className={styles.filterButtons}>
            <button
              onClick={() => setFilter('all')}
              className={`${styles.filterBtn} ${filter === 'all' ? styles.filterActive : ''}`}
            >
              All Plots ({PLOTS.length})
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`${styles.filterBtn} ${filter === 'upcoming' ? styles.filterActive : ''}`}
            >
              Upcoming Phase II (6)
            </button>
            <button
              onClick={() => setFilter('sold')}
              className={`${styles.filterBtn} ${filter === 'sold' ? styles.filterActive : ''}`}
            >
              Delivered Phase I (6)
            </button>
          </div>

          <span className={styles.legend}>
            <span className={styles.legendSold}>● Delivered</span>
            <span className={styles.legendUpcoming}>● Register Interest</span>
          </span>
        </div>

        {/* Main Interactive Grid & Inspector */}
        <div className={styles.interactiveGrid}>

          {/* Master Layout Matrix (Interactive Plot Map) */}
          <div className={styles.layoutBoard}>
            <div className={styles.roadTop}>
              <span className={styles.roadSign}>▲ 30 METER MAIN ARTERIAL ROAD TOUCH (SWAMINARAYAN GURUKUL ROAD) ▲</span>
            </div>

            <div className={styles.plotsContainer}>
              {filteredPlots.map((plot) => {
                const isSelected = selectedPlot.id === plot.id
                const isSold = plot.status === 'Sold Out'

                return (
                  <motion.div
                    key={plot.id}
                    onClick={() => setSelectedPlot(plot)}
                    className={`${styles.plotCard} ${isSelected ? styles.plotSelected : ''} ${isSold ? styles.plotSold : styles.plotUpcoming}`}
                    whileHover={{ scale: 1.04, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className={styles.plotCardTop}>
                      <span className={styles.plotNumber}>PLOT {plot.id}</span>
                      <span className={styles.plotDimBadge}>{plot.dim}</span>
                    </div>

                    <div className={styles.plotArea}>{plot.size}</div>

                    <div className={styles.plotFacing}>
                      <span>{plot.facing}</span>
                    </div>

                    <div className={styles.plotStatusText}>
                      {isSold ? 'Sold Out' : 'Open for EOI'}
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className={styles.roadBottom}>
              <span>9 METER WIDE INTERNAL ACCESS ROAD • PAVED & ILLUMINATED</span>
            </div>
          </div>

          {/* Selected Plot 3D Holographic Inspector */}
          <AnimatePresence mode="wait">
            {selectedPlot && (
              <motion.div
                key={selectedPlot.id}
                className={`${styles.inspectorCard} glass-dark`}
                initial={{ opacity: 0, x: 24, rotateY: 10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -24, rotateY: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className={styles.inspectorHeader}>
                  <span className={styles.inspectorTag}>PLOT SPECIFICATION DOSSIER</span>
                  <span className={selectedPlot.status === 'Sold Out' ? styles.badgeSold : styles.badgeUpcoming}>
                    {selectedPlot.status}
                  </span>
                </div>

                <h3 className={styles.inspectorTitle}>
                  Plot #{selectedPlot.id} • {selectedPlot.size}
                </h3>
                <p className={selectedPlot.status === 'Sold Out' ? styles.inspectorProjectSold : styles.inspectorProjectUpcoming}>
                  {selectedPlot.phase} Layout • {selectedPlot.road}
                </p>

                <div className={styles.specsTable}>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Dimensions</span>
                    <span className={styles.tableVal}>{selectedPlot.dim}</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Vastu Orientation</span>
                    <span className={styles.tableVal}>{selectedPlot.facing}</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Road Connectivity</span>
                    <span className={styles.tableVal}>{selectedPlot.road}</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Legal Title</span>
                    <span className={styles.tableVal}>N.A.T.P. Sanctioned</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Bank Loan</span>
                    <span className={styles.tableVal}>Eligible (Nationalized Banks)</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span className={styles.tableLabel}>Documentation</span>
                    <span className={styles.tableVal}>In-House Sanga Bond Writer</span>
                  </div>
                </div>

                <div className={styles.inspectorActions}>
                  <a
                    href={waLink(`Hello, I am enquiring about Plot #${selectedPlot.id} (${selectedPlot.size}, ${selectedPlot.facing}) at Siddhanath Properties.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-gold ${styles.inspectorBtn}`}
                  >
                    <WhatsAppIcon size={16} />
                    <span>Enquire This Plot</span>
                  </a>
                </div>

                <div className={styles.guaranteeText}>
                  ✓ Boundary marked with permanent boundary stones • 100% unencumbered land parcel
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  )
}
