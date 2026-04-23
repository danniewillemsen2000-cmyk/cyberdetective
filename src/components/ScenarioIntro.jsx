import { motion } from 'framer-motion'
import { scenarios } from '../data/scenarios'

export default function ScenarioIntro({ scenarioIndex, onContinue }) {
  const scenario = scenarios[scenarioIndex]

  return (
    <motion.div
      key={scenarioIndex}
      className="relative z-10 min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero image */}
      <div className="relative h-64 md:h-80 overflow-hidden flex-shrink-0">
        <img
          src={scenario.photoUrl}
          alt={scenario.org}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.35) saturate(0.6)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(8,11,15,0.2) 0%, rgba(8,11,15,0.98) 100%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: scenario.accentColor }}>
              Scenario {scenarioIndex + 1} van {scenarios.length}
            </span>
            <span className="text-text-tertiary font-mono text-xs">·</span>
            <span className="font-mono text-xs text-text-tertiary uppercase tracking-wider">{scenario.sector}</span>
            <span className="text-text-tertiary font-mono text-xs">·</span>
            <span className="font-mono text-xs text-text-tertiary">{scenario.year}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-text-primary">
            {scenario.org}
          </h1>
          <p className="text-text-secondary text-sm mt-1">{scenario.country}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-8 md:py-10">

        {/* Intro paragraphs */}
        <div className="space-y-4 mb-8">
          {scenario.intro.map((para, i) => (
            <motion.p
              key={i}
              className="text-text-primary leading-relaxed text-base md:text-lg"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          className="border-l-2 pl-5 py-1 mb-8 italic text-text-secondary text-sm md:text-base leading-relaxed"
          style={{ borderColor: scenario.accentColor }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          {scenario.quote}
        </motion.blockquote>

        {/* Impact stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {scenario.impactStats.map((stat, i) => (
            <div
              key={i}
              className="rounded-lg p-4 border"
              style={{
                background: stat.color === 'red' ? '#2A1515' : '#2A1F0A',
                borderColor: stat.color === 'red' ? 'rgba(255,68,68,0.3)' : 'rgba(255,140,0,0.3)',
              }}
            >
              <div
                className="font-mono text-xl font-bold mb-1"
                style={{ color: stat.color === 'red' ? '#FF4444' : '#FF8C00' }}
              >
                {stat.value}
              </div>
              <div className="text-text-tertiary text-xs leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Aftermath */}
        <motion.div
          className="rounded-lg border border-border bg-surface p-5 mb-10 text-text-secondary text-sm leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <span className="font-mono text-xs text-text-tertiary uppercase tracking-wider block mb-2">Aftermath</span>
          {scenario.aftermath}
        </motion.div>

        <motion.button
          onClick={onContinue}
          className="w-full py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:opacity-90 active:scale-98"
          style={{
            background: `linear-gradient(135deg, ${scenario.accentColor}, ${scenario.accentColor}99)`,
            color: '#080B0F',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          Start de vragen →
        </motion.button>
      </div>
    </motion.div>
  )
}
