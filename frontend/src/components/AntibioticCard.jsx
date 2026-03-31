import { motion } from 'framer-motion'
import ResistanceBadge from './ResistanceBadge'

/**
 * Single antibiotic result card with 3D hover tilt effect
 */
export default function AntibioticCard({ name, label, index }) {
  const colorMap = {
    Susceptible:  { border: 'rgba(16,185,129,0.3)', glow: 'rgba(16,185,129,0.08)' },
    Intermediate: { border: 'rgba(245,158,11,0.3)', glow: 'rgba(245,158,11,0.08)' },
    Resistant:    { border: 'rgba(239,68,68,0.3)',  glow: 'rgba(239,68,68,0.08)'  },
    Error:        { border: 'rgba(148,163,184,0.2)',glow: 'rgba(148,163,184,0.05)' },
  }
  const { border, glow } = colorMap[label] || colorMap.Error

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5, rotateX: 3, scale: 1.02 }}
      className="card-3d"
      style={{
        background: `rgba(30,41,59,0.7)`,
        border: `1px solid ${border}`,
        borderRadius: 14,
        padding: '18px 20px',
        boxShadow: `0 4px 20px ${glow}`,
        backdropFilter: 'blur(10px)',
        cursor: 'default',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}
    >
      {/* Antibiotic name */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: 11, color: '#64748b', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Antibiotic
          </p>
          <p style={{ fontSize: 17, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', marginTop: 2 }}>
            {name}
          </p>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
          border: `1px solid ${border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
        }}>
          {label === 'Susceptible' ? '💊' : label === 'Resistant' ? '🚫' : label === 'Intermediate' ? '⚠️' : '❓'}
        </div>
      </div>

      {/* Badge */}
      <ResistanceBadge label={label} />
    </motion.div>
  )
}
