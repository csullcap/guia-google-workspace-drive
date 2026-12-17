import type { QuizQuestionData } from '../../data/quizQuestions'

export function QuizReview({ questions, answers }: { questions: QuizQuestionData[]; answers: Record<number, string> }) {
  return <div className="quiz-review"><h3>Revisa tus respuestas</h3>
    {questions.map((q, index) => {
      const chosen = answers[q.id]
      const correct = chosen === q.correctAnswer
      return <details key={q.id} className={correct ? 'review-correct' : 'review-wrong'}>
        <summary><span>{correct ? '✓' : '!'}</span><b>{index + 1}. {q.question}</b><em>{correct ? 'Correcta' : 'Por revisar'}</em></summary>
        <div><p><strong>Tu respuesta:</strong> {q.options.find((o) => o.id === chosen)?.text ?? 'Sin respuesta'}</p>{!correct && <p><strong>Respuesta correcta:</strong> {q.options.find((o) => o.id === q.correctAnswer)?.text}</p>}<p>{q.explanation}</p><a href={`#/modulo/${q.moduleId}`}>Revisar módulo →</a></div>
      </details>
    })}
  </div>
}

