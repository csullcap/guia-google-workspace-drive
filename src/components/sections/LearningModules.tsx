import { modules } from '../../data/practices'
import { PracticeCard } from '../learning/PracticeCard'

type Props = { moduleId: string }

export function LearningModules({ moduleId }: Props) {
  const module = modules.find((item) => item.id === moduleId) ?? modules[0]
  const currentIndex = modules.findIndex((item) => item.id === module.id)
  const previous = modules[currentIndex - 1]
  const next = modules[currentIndex + 1]

  return <section id={module.id} className={`module module-${module.id}`}>
    <header className="module-header reveal-section">
      <span className="module-index">Módulo {module.number} de 04</span><span className="module-line" aria-hidden="true" />
      <span className="eyebrow">{module.eyebrow}</span><h1>{module.title}</h1><p>{module.description}</p>
    </header>
    <div className="practice-list">{module.practices.map((practice) => <PracticeCard key={practice.id} practice={practice} />)}</div>
    <nav className="module-pagination" aria-label="Navegación entre módulos">
      {previous ? <a href={`#/modulo/${previous.id}`}><span>← Módulo anterior</span><b>{previous.title}</b></a> : <a href="#/inicio"><span>← Volver</span><b>Presentación</b></a>}
      {next ? <a className="is-next" href={`#/modulo/${next.id}`}><span>Siguiente módulo →</span><b>{next.title}</b></a> : <a className="is-next" href="#/evaluacion"><span>Continuar →</span><b>Evaluación final</b></a>}
    </nav>
  </section>
}
