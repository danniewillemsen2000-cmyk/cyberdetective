import { useState } from 'react'
import { motion } from 'framer-motion'

export default function StartScreen({ onStart }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) onStart(name.trim())
  }

  return (
    <motion.div
      className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-3"
      >
        <span className="font-mono text-xs tracking-widest text-text-secondary uppercase">
          Educatief Cybersecurity Spel
        </span>
      </motion.div>

      <motion.h1
        className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4 glow-cyan-text"
        style={{ color: '#00D4FF' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        CyberDetective
      </motion.h1>

      <motion.p
        className="text-text-secondary text-lg md:text-xl max-w-xl mb-3 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Zes echte incidenten. Dertig vragen. Eén vraag: hoe kwetsbaar is jouw organisatie?
      </motion.p>

      <motion.p
        className="text-text-tertiary text-sm max-w-md mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Je krijgt geen feedback per vraag — pas aan het einde wordt alles onthuld.
      </motion.p>

      <motion.form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4 w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Jouw naam of studentnummer"
          maxLength={40}
          className="w-full bg-surface border border-border rounded-lg px-5 py-3.5 text-text-primary placeholder-text-tertiary text-base focus:border-cyan-bright transition-colors"
          style={{ fontFamily: 'Inter, sans-serif' }}
          autoFocus
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full py-3.5 rounded-lg font-semibold text-base transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: name.trim() ? 'linear-gradient(135deg, #00D4FF, #00A8CC)' : '#30363D',
            color: name.trim() ? '#080B0F' : '#8B949E',
          }}
        >
          Start het spel →
        </button>
      </motion.form>

      <motion.div
        className="mt-16 flex gap-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {[
          { value: '6', label: 'echte incidenten' },
          { value: '30', label: 'vragen' },
          { value: '3', label: 'kwetsbaarheidspijlers' },
        ].map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center">
            <span className="font-mono text-2xl font-bold" style={{ color: '#00D4FF' }}>{value}</span>
            <span className="text-text-tertiary text-xs mt-1">{label}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}
