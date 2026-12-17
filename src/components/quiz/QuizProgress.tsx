export function QuizProgress({ current, total }: { current: number; total: number }) {
  const value = Math.round(((current + 1) / total) * 100)
  return <div className="quiz-progress">
    <div><span>Pregunta {current + 1} de {total}</span><span>{value}%</span></div>
    <div className="progress-track" role="progressbar" aria-label="Progreso de la evaluación" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}><span style={{ width: `${value}%` }} /></div>
  </div>
}

