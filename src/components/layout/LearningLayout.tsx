import { modules } from '../../data/practices'
import { LearningModules } from '../sections/LearningModules'
import { QuizSection } from '../quiz/QuizSection'

type Props = { moduleId?: string; showQuiz?: boolean }

export function LearningLayout({ moduleId = 'organizacion', showQuiz = false }: Props) {
  const currentIndex = showQuiz ? modules.length : Math.max(0, modules.findIndex((module) => module.id === moduleId))
  const progress = Math.round(((currentIndex + (showQuiz ? 0 : 1)) / modules.length) * 100)

  return <div className="learning-shell">
    <aside className="learning-sidebar" aria-label="Módulos de aprendizaje">
      <a href="#/inicio" className="sidebar-back"><span aria-hidden="true">←</span> Presentación</a>
      <div className="sidebar-title"><span>Guía interactiva</span><h2>Ruta de aprendizaje</h2></div>
      <nav className="module-nav">
        {modules.map((module, index) => {
          const active = !showQuiz && module.id === moduleId
          const completed = index < currentIndex
          return <a key={module.id} href={`#/modulo/${module.id}`} className={active ? 'is-active' : completed ? 'is-complete' : ''} aria-current={active ? 'page' : undefined}>
            <span className="sidebar-number">{completed ? '✓' : module.number}</span>
            <span><small>Módulo {module.number}</small><b>{module.title}</b></span>
          </a>
        })}
        <a href="#/evaluacion" className={`quiz-nav-link ${showQuiz ? 'is-active' : ''}`} aria-current={showQuiz ? 'page' : undefined}>
          <span className="sidebar-number">?</span><span><small>Cierre</small><b>Evaluación final</b></span>
        </a>
      </nav>
      <div className="sidebar-progress"><div><span>Progreso</span><b>{progress}%</b></div><div><i style={{ width: `${progress}%` }} /></div></div>
      <p className="sidebar-note">Tu avance no se almacena. Puedes recorrer los módulos en el orden que prefieras.</p>
    </aside>
    <main id="contenido" className="learning-content">
      <div className="mobile-module-nav">
        <label htmlFor="module-select">Sección actual</label>
        <select id="module-select" value={showQuiz ? 'evaluacion' : moduleId} onChange={(event) => { window.location.hash = event.target.value === 'evaluacion' ? '/evaluacion' : `/modulo/${event.target.value}` }}>
          {modules.map((module) => <option key={module.id} value={module.id}>Módulo {module.number}: {module.title}</option>)}
          <option value="evaluacion">Evaluación final</option>
        </select>
      </div>
      <div className="learning-content-inner">{showQuiz ? <QuizSection /> : <LearningModules moduleId={moduleId} />}</div>
    </main>
  </div>
}
