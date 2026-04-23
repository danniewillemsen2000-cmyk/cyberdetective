export function calculateRiskProfile(scenarios, answers) {
  const scores = { mens: 0, proc: 0, tech: 0 }
  const maxScores = { mens: 0, proc: 0, tech: 0 }

  scenarios.forEach((scenario, si) => {
    scenario.questions.forEach((q, qi) => {
      maxScores[q.category] += q.weight
      if (answers[si]?.[qi] !== q.correctIndex) {
        scores[q.category] += q.weight
      }
    })
  })

  return {
    mens: Math.round((scores.mens / (maxScores.mens || 1)) * 100),
    proc: Math.round((scores.proc / (maxScores.proc || 1)) * 100),
    tech: Math.round((scores.tech / (maxScores.tech || 1)) * 100),
  }
}

export function getTopVulnerabilities(profile, count = 2) {
  return Object.entries(profile)
    .sort(([, a], [, b]) => b - a)
    .slice(0, count)
    .map(([key]) => key)
}

export const categoryLabels = {
  mens: 'Mens',
  proc: 'Proces',
  tech: 'Technologie',
}

export const categoryColors = {
  mens: '#FF4444',
  proc: '#FF8C00',
  tech: '#C084FC',
}
