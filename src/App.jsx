import { AnimatePresence } from 'framer-motion'
import SwirlBackground from './components/SwirlBackground'
import StartScreen from './components/StartScreen'
import ScenarioIntro from './components/ScenarioIntro'
import QuestionCard from './components/QuestionCard'
import EndScreen from './components/EndScreen'
import { useGameState } from './hooks/useGameState'

export default function App() {
  const { state, setPlayerName, startGame, startQuestions, selectOption, confirmAnswer, resetGame } = useGameState()

  const handleStart = (name) => {
    setPlayerName(name)
    startGame()
  }

  return (
    <div className="min-h-screen bg-void">
      <SwirlBackground />

      <AnimatePresence mode="wait">
        {state.screen === 'start' && (
          <StartScreen key="start" onStart={handleStart} />
        )}

        {state.screen === 'intro' && (
          <ScenarioIntro
            key={`intro-${state.currentScenario}`}
            scenarioIndex={state.currentScenario}
            onContinue={startQuestions}
          />
        )}

        {state.screen === 'question' && (
          <QuestionCard
            key={`q-${state.currentScenario}-${state.currentQuestion}`}
            scenarioIndex={state.currentScenario}
            questionIndex={state.currentQuestion}
            selectedOption={state.selectedOption}
            onSelect={selectOption}
            onConfirm={confirmAnswer}
          />
        )}

        {state.screen === 'end' && (
          <EndScreen
            key="end"
            playerName={state.playerName}
            answers={state.answers}
            onReset={resetGame}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
