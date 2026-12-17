import { modules } from '../../data/practices'
import { PracticeCard } from '../learning/PracticeCard'

export function LearningModules() {
  return <div className="modules-wrap">
    {modules.map((module) => <section id={module.id} className={`module module-${module.id}`} key={module.id}>
      <div className="page-shell">
        <header className="module-header reveal-section">
          <span className="module-index">Módulo {module.number}</span><span className="module-line" aria-hidden="true" />
          <span className="eyebrow">{module.eyebrow}</span><h2>{module.title}</h2><p>{module.description}</p>
        </header>
        <div className="practice-list">{module.practices.map((practice) => <PracticeCard key={practice.id} practice={practice} />)}</div>
      </div>
    </section>)}
  </div>
}
