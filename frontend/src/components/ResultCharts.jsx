import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { motion } from 'framer-motion'

const COLORS = {
  Susceptible:  '#10b981',
  Intermediate: '#f59e0b',
  Resistant:    '#ef4444',
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#1e293b', border: '1px solid rgba(14,165,233,0.3)',
        borderRadius: 8, padding: '8px 14px', fontSize: 13, color: '#e2e8f0',
      }}>
        <p style={{ fontWeight: 600 }}>{payload[0].payload.name}</p>
        <p style={{ color: COLORS[payload[0].payload.label] || '#94a3b8' }}>
          {payload[0].payload.label}
        </p>
      </div>
    )
  }
  return null
}

/**
 * ResultCharts — bar + pie charts showing prediction distribution
 */
export default function ResultCharts({ predictions }) {
  // Prepare bar-chart data
  const barData = Object.entries(predictions).map(([name, label]) => ({
    name,
    label,
    value: label === 'Susceptible' ? 1 : label === 'Intermediate' ? 2 : 3,
    fill:  COLORS[label] || '#94a3b8',
  }))

  // Prepare pie-chart data
  const counts = { Susceptible: 0, Intermediate: 0, Resistant: 0 }
  Object.values(predictions).forEach(l => { if (counts[l] !== undefined) counts[l]++ })
  const pieData = Object.entries(counts)
    .filter(([, v]) => v > 0)
    .map(([name, value]) => ({ name, value }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}
    >
      {/* ── Bar Chart ─────────────────────────────── */}
      <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 20, fontFamily: 'Outfit, sans-serif' }}>
          📊 Antibiotic Resistance Overview
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={barData} margin={{ top: 4, right: 8, left: -20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              angle={-45}
              textAnchor="end"
              interval={0}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {barData.map((entry, idx) => (
                <Cell key={idx} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
          {Object.entries(COLORS).map(([label, color]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#94a3b8' }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* ── Pie Chart ─────────────────────────────── */}
      <div className="glass" style={{ borderRadius: 16, padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 20, fontFamily: 'Outfit, sans-serif' }}>
          🥧 Resistance Distribution
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%" cy="45%"
              outerRadius={90}
              innerRadius={50}
              dataKey="value"
              paddingAngle={3}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={{ stroke: '#475569' }}
            >
              {pieData.map((entry, idx) => (
                <Cell key={idx} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v, n) => [v, n]}
              contentStyle={{ background: '#1e293b', border: '1px solid rgba(14,165,233,0.3)', borderRadius: 8, color: '#e2e8f0' }}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Counts */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 4, flexWrap: 'wrap' }}>
          {pieData.map(({ name, value }) => (
            <div key={name} style={{
              background: `${COLORS[name]}20`, border: `1px solid ${COLORS[name]}40`,
              borderRadius: 8, padding: '6px 14px', textAlign: 'center',
            }}>
              <p style={{ fontSize: 20, fontWeight: 800, color: COLORS[name], fontFamily: 'Outfit, sans-serif' }}>{value}</p>
              <p style={{ fontSize: 11, color: '#94a3b8' }}>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
