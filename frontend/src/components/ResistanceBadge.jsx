import { motion } from 'framer-motion'

/**
 * Animated resistance badge  (Susceptible / Intermediate / Resistant)
 */
export default function ResistanceBadge({ label, size = 'md' }) {
  const cfg = {
    Susceptible:  { cls: 'badge-susceptible',  icon: '✓', dot: '#10b981' },
    Intermediate: { cls: 'badge-intermediate', icon: '◐', dot: '#f59e0b' },
    Resistant:    { cls: 'badge-resistant',    icon: '✕', dot: '#ef4444' },
    Error:        { cls: 'badge-intermediate', icon: '?', dot: '#94a3b8' },
  }

  const { cls, icon, dot } = cfg[label] || cfg.Error
  const fontSize = size === 'sm' ? 11 : 13
  const pad      = size === 'sm' ? '3px 10px' : '5px 14px'

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cls}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: pad, borderRadius: 999,
        fontWeight: 600, fontSize,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <span style={{
        width: 7, height: 7, borderRadius: '50%',
        background: dot, flexShrink: 0,
      }} />
      {icon} {label}
    </motion.span>
  )
}
