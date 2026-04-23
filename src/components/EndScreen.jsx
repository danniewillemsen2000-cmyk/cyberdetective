import { motion } from 'framer-motion'
import { scenarios } from '../data/scenarios'
import { incidents, casusTips } from '../data/incidents'
import { calculateRiskProfile, getTopVulnerabilities, categoryLabels, categoryColors } from '../utils/riskEngine'
import VulnerabilityBars from './VulnerabilityBars'
import IncidentCard from './IncidentCard'

export default function EndScreen({ playerName, answers, onReset }) {
  const profile = calculateRiskProfile(scenarios, answers)
  const topVulns = getTopVulnerabilities(profile, 2)

  const shownIncidents = topVulns.flatMap(cat =>
    incidents[cat].slice(0, 2).map(inc => ({ incident: inc, category: cat }))
  )

  return (
    <div className="relative z-10 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-12">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs tracking-widest text-text-tertiary uppercase block mb-4">
            Resultaten voor {playerName}
          </span>
          <h1
            className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight"
            style={{ color: '#E6EDF3' }}
          >
            Als jouw keuzes een bedrijf zouden zijn...
          </h1>
          <p className="text-text-secondary text-base max-w-xl mx-auto leading-relaxed">
            Op basis van jouw 30 antwoorden heeft je virtuele bedrijf de volgende incidenten meegemaakt.
          </p>
        </motion.div>

        {/* Vulnerability profile */}
        <motion.div
          className="bg-surface border border-border rounded-xl p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="font-semibold text-text-primary mb-5 text-base">Kwetsbaarheidsprofiel</h2>
          <VulnerabilityBars profile={profile} />
        </motion.div>

        {/* Top vulnerabilities label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-semibold text-text-primary text-base">Incidenten in jouw organisatie</h2>
          <div className="flex gap-2">
            {topVulns.map(cat => (
              <span
                key={cat}
                className="font-mono text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${categoryColors[cat]}20`, color: categoryColors[cat] }}
              >
                {categoryLabels[cat]}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Incident cards */}
        <div className="space-y-3 mb-8">
          {shownIncidents.map(({ incident, category }, i) => (
            <IncidentCard key={i} incident={incident} category={category} index={i} />
          ))}
        </div>

        {/* Casus tips */}
        <div className="space-y-3 mb-10">
          {topVulns.map((cat, i) => (
            <motion.div
              key={cat}
              className="rounded-xl border p-5"
              style={{ background: '#0D1A0A', borderColor: 'rgba(74,222,128,0.25)' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-green-400 text-sm">💡</span>
                <span className="font-mono text-xs text-green-400 uppercase tracking-wider">
                  Tip — {categoryLabels[cat]}
                </span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">{casusTips[cat]}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing message */}
        <motion.div
          className="text-center rounded-xl border border-border bg-surface p-8 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-text-primary font-semibold text-lg mb-2">
            Bespreek straks in je groepje:
          </p>
          <p className="text-text-secondary text-base">
            Herken je deze kwetsbaarheden in jouw praktijkcasus?
          </p>
        </motion.div>

        {/* Reset button */}
        <motion.button
          onClick={onReset}
          className="w-full py-4 rounded-xl font-semibold text-sm text-text-secondary border border-border hover:border-text-secondary transition-colors duration-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          Opnieuw spelen
        </motion.button>
      </div>
    </div>
  )
}
