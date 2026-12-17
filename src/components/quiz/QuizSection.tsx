import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { quizQuestions } from '../../data/quizQuestions'
import { QuizProgress } from './QuizProgress'
import { QuizQuestion } from './QuizQuestion'
import { QuizResults } from './QuizResults'
import { SectionTitle } from '../ui/SectionTitle'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function QuizSection() {
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [notice, setNotice] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const question = quizQuestions[current]

  useEffect(() => {
    if (!panel.current || reduced || !started) return
    gsap.fromTo(panel.current.querySelector('.quiz-question'), { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: .35, ease: 'power2.out' })
  }, [current, started, reduced])

  const finish = () => {
    const unanswered = quizQuestions.filter((q) => !answers[q.id]).length
    if (unanswered) { setNotice(`Aún tienes ${unanswered} ${unanswered === 1 ? 'pregunta sin responder' : 'preguntas sin responder'}. Puedes volver y completarlas.`); return }
    setNotice(''); setFinished(true); requestAnimationFrame(() => document.querySelector<HTMLElement>('.quiz-results')?.focus())
  }
  const restart = () => { setAnswers({}); setCurrent(0); setFinished(false); setStarted(true); setNotice(''); document.querySelector('#evaluacion')?.scrollIntoView() }

  return <section id="evaluacion" className="section quiz-section"><div className="page-shell narrow">
    <SectionTitle eyebrow="Comprueba lo aprendido" title="Evaluación final" text="Diez preguntas, sin límite de tiempo. Puedes revisar tus respuestas antes de finalizar." align="center" />
    {!started && <div className="quiz-start"><div className="quiz-start-icon" aria-hidden="true">?</div><h3>¿Listo para poner a prueba tus conocimientos?</h3><p>Necesitas 7 de 10 respuestas correctas para alcanzar el resultado recomendado. Todo se procesa localmente en tu navegador.</p><button className="button button-primary" type="button" onClick={() => setStarted(true)}>Comenzar evaluación →</button><span>10 preguntas · Aproximadamente 5 minutos</span></div>}
    {started && !finished && <div className="quiz-panel" ref={panel}>
      <QuizProgress current={current} total={quizQuestions.length} />
      <QuizQuestion data={question} selected={answers[question.id]} onSelect={(answer) => { setAnswers({ ...answers, [question.id]: answer }); setNotice('') }} />
      <div className="quiz-nav"><button type="button" className="button button-secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>← Anterior</button>{current < quizQuestions.length - 1 ? <button type="button" className="button button-primary" onClick={() => setCurrent(current + 1)}>Siguiente →</button> : <button type="button" className="button button-primary" onClick={finish}>Finalizar evaluación</button>}</div>
      {notice && <div className="quiz-notice" role="alert"><span aria-hidden="true">!</span>{notice}</div>}
    </div>}
    {finished && <QuizResults questions={quizQuestions} answers={answers} onRestart={restart} />}
  </div></section>
}
