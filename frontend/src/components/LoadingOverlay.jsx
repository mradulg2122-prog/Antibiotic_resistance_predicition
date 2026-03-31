import { motion } from 'framer-motion'

/**
 * Animated loading overlay shown during API prediction call
 */
export default function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(15,23,42,0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 24,
      }}
    >
      {/* Spinning DNA helix illusion */}
      <div style={{ position: 'relative', width: 80, height: 80 }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2 - i * 0.2, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', inset: i * 10,
              borderRadius: '50%',
              border: `2px solid transparent`,
              borderTopColor: i === 0 ? '#0ea5e9' : i === 1 ? '#14b8a6' : '#6366f1',
            }}
          />
        ))}
      </div>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>
          Analyzing Patient Data
        </p>
        <p style={{ fontSize: 14, color: '#64748b', marginTop: 6 }}>
          Running AI resistance prediction models…
        </p>
      </div>
      {/* Animated dots */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ea5e9' }}
          />
        ))}
      </div>
    </motion.div>
  )
}
