import { motion, AnimatePresence } from 'framer-motion'
import { scenarios } from '../data/scenarios'
import StepIndicator from './StepIndicator'
import ProgressBar from './ProgressBar'

export default function QuestionCard({ scenarioIndex, questionIndex, selectedOption, onSelect, onConfirm }) {
  const scenario = scenarios[scenarioIndex]
  const question = scenario.questions[questionIndex]

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <ProgressBar scenarioIndex={scenarioIndex} questionIndex={questionIndex} />

      {/* Header */}
      <div className="border-b border-border bg-deep/80 backdrop-blur-sm px-6 py-4 flex-shrink-0">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-text-tertiary uppercase tracking-wider">
              Scenario {scenarioIndex + 1}
            </span>
            <span className="text-text-tertiary text-xs">·</span>
            <span className="font-semibold text-text-primary text-sm">{scenario.org}</span>
          </div>
          <StepIndicator
            scenarioIndex={scenarioIndex}
            questionIndex={questionIndex}
            accentColor={scenario.accentColor}
          />
        </div>
      </div>

      {/* Question area */}
      <div className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenarioIndex}-${questionIndex}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            {/* Step label */}
            <div className="mb-4">
              <span
                className="font-mono text-xs tracking-widest uppercase px-2.5 py-1 rounded-full border"
                style={{
                  color: scenario.accentColor,
                  background: `${scenario.accentColor}15`,
                  borderColor: `${scenario.accentColor}40`,
                }}
              >
                Stap {questionIndex + 1} — {question.step}
              </span>
            </div>

            {/* Question */}
            <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-8 leading-tight">
              {question.question}
            </h2>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {question.options.map((option, i) => {
                const isSelected = selectedOption === i
                return (
                  <motion.button
                    key={i}
                    onClick={() => onSelect(i)}
                    className="w-full text-left p-4 rounded-xl border transition-all duration-200 group"
                    style={{
                      background: isSelected ? `${scenario.accentColor}15` : '#161B22',
                      borderColor: isSelected ? `${scenario.accentColor}60` : '#30363D',
                    }}
                    whileHover={{ scale: 1.005 }}
                    whileTap={{ scale: 0.998 }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center font-mono text-xs font-bold mt-0.5 transition-all duration-200"
                        style={{
                          borderColor: isSelected ? scenario.accentColor : '#484F58',
                          background: isSelected ? scenario.accentColor : 'transparent',
                          color: isSelected ? '#080B0F' : '#484F58',
                        }}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span
                        className="text-sm md:text-base leading-relaxed transition-colors duration-200"
                        style={{ color: isSelected ? '#E6EDF3' : '#8B949E' }}
                      >
                        {option}
                      </span>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Confirm button */}
            <motion.button
              onClick={onConfirm}
              disabled={selectedOption === null}
              className="w-full py-4 rounded-xl font-semibold text-base transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: selectedOption !== null
                  ? `linear-gradient(135deg, ${scenario.accentColor}, ${scenario.accentColor}AA)`
                  : '#21262D',
                color: selectedOption !== null ? '#080B0F' : '#484F58',
              }}
              whileHover={selectedOption !== null ? { scale: 1.01 } : {}}
              whileTap={selectedOption !== null ? { scale: 0.99 } : {}}
            >
              Bevestig antwoord →
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
