import { useState, useCallback } from 'react'
import { scenarios } from '../data/scenarios'

const initialState = {
  screen: 'start',
  playerName: '',
  currentScenario: 0,
  currentQuestion: 0,
  showingIntro: true,
  answers: scenarios.map(() => []),
  selectedOption: null,
}

export function useGameState() {
  const [state, setState] = useState(initialState)

  const setPlayerName = useCallback((name) => {
    setState(s => ({ ...s, playerName: name }))
  }, [])

  const startGame = useCallback(() => {
    setState(s => ({ ...s, screen: 'intro', currentScenario: 0, showingIntro: true }))
  }, [])

  const startQuestions = useCallback(() => {
    setState(s => ({ ...s, showingIntro: false, screen: 'question', currentQuestion: 0, selectedOption: null }))
  }, [])

  const selectOption = useCallback((index) => {
    setState(s => ({ ...s, selectedOption: index }))
  }, [])

  const confirmAnswer = useCallback(() => {
    setState(s => {
      if (s.selectedOption === null) return s
      const newAnswers = s.answers.map((a, i) =>
        i === s.currentScenario ? [...a, s.selectedOption] : a
      )
      const scenario = scenarios[s.currentScenario]
      const isLastQuestion = s.currentQuestion === scenario.questions.length - 1
      const isLastScenario = s.currentScenario === scenarios.length - 1

      if (isLastQuestion && isLastScenario) {
        return { ...s, answers: newAnswers, screen: 'end', selectedOption: null }
      } else if (isLastQuestion) {
        return {
          ...s,
          answers: newAnswers,
          currentScenario: s.currentScenario + 1,
          currentQuestion: 0,
          showingIntro: true,
          screen: 'intro',
          selectedOption: null,
        }
      } else {
        return {
          ...s,
          answers: newAnswers,
          currentQuestion: s.currentQuestion + 1,
          selectedOption: null,
        }
      }
    })
  }, [])

  const resetGame = useCallback(() => {
    setState(initialState)
  }, [])

  return { state, setPlayerName, startGame, startQuestions, selectOption, confirmAnswer, resetGame }
}
