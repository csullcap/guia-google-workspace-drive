import type { QuizQuestionData } from '../../data/quizQuestions'
import { QuizReview } from './QuizReview'

type Props = { questions: QuizQuestionData[]; answers: Record<number, string>; onRestart: () => void }
export function QuizResults({ questions, answers, onRestart }: Props) {
  const score = questions.filter((q) => answers[q.id] === q.correctAnswer).length
  const percent = Math.round(score / questions.length * 100)
  const passed = score >= 7
  return <div className="quiz-results" aria-live="polite" tabIndex={-1}>
    <div className="result-hero"><span className="result-icon" aria-hidden="true">{passed ? '✓' : '↻'}</span><span className="eyebrow">Evaluación completada</span><h3>{passed ? '¡Buen trabajo!' : 'Sigue aprendiendo'}</h3><div className="score"><strong>{score}</strong><span>/ {questions.length}</span></div><p>{percent}% de respuestas correctas. {passed ? 'Has demostrado una buena comprensión de las prácticas presentadas.' : 'Revisa los módulos señalados e inténtalo nuevamente.'}</p><button className="button button-primary" type="button" onClick={onRestart}>Repetir evaluación ↻</button></div>
    <QuizReview questions={questions} answers={answers} />
  </div>
}

