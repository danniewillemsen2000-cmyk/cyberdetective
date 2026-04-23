import { scenarios } from '../data/scenarios'

export default function StepIndicator({ scenarioIndex, questionIndex, accentColor }) {
  const steps = scenarios[scenarioIndex].questions.map(q => q.step)

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-1">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs transition-all duration-300"
            style={{
              background: i === questionIndex
                ? `${accentColor}20`
                : i < questionIndex ? '#161B22' : 'transparent',
              color: i === questionIndex
                ? accentColor
                : i < questionIndex ? '#484F58' : '#484F58',
              border: i === questionIndex
                ? `1px solid ${accentColor}50`
                : '1px solid transparent',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{
                background: i === questionIndex
                  ? accentColor
                  : i < questionIndex ? '#30363D' : '#30363D',
              }}
            />
            {step}
          </div>
          {i < steps.length - 1 && (
            <span className="text-text-tertiary text-xs">›</span>
          )}
        </div>
      ))}
    </div>
  )
}
