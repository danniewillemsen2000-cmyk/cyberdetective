import { scenarios } from '../data/scenarios'

export default function ProgressBar({ scenarioIndex, questionIndex }) {
  const totalQuestions = scenarios.reduce((acc, s) => acc + s.questions.length, 0)
  const answeredQuestions = scenarios
    .slice(0, scenarioIndex)
    .reduce((acc, s) => acc + s.questions.length, 0) + questionIndex
  const progress = (answeredQuestions / totalQuestions) * 100

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-surface">
      <div
        className="h-full transition-all duration-500 ease-out"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #00A8CC, #00D4FF)',
        }}
      />
    </div>
  )
}
