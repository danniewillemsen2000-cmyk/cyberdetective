import { motion } from 'framer-motion'
import { categoryLabels, categoryColors } from '../utils/riskEngine'

export default function IncidentCard({ incident, category, index }) {
  const color = categoryColors[category]

  return (
    <motion.div
      className="rounded-xl border p-5"
      style={{
        background: '#161B22',
        borderColor: `${color}30`,
        borderLeftWidth: '3px',
        borderLeftColor: color,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="font-mono text-xs px-2 py-0.5 rounded-full"
          style={{ background: `${color}20`, color }}
        >
          {categoryLabels[category]}
        </span>
        <span className="text-text-tertiary font-mono text-xs">Incident</span>
      </div>
      <p className="text-text-primary font-semibold text-sm mb-2 leading-snug">{incident.headline}</p>
      <p className="text-text-secondary text-xs leading-relaxed">{incident.detail}</p>
    </motion.div>
  )
}
