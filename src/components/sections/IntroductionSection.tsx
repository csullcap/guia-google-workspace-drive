import { SectionTitle } from '../ui/SectionTitle'

const items = [
  { n: '01', icon: '⌁', title: 'Organiza', text: 'Estructura y nombra para encontrar.' },
  { n: '02', icon: '◇', title: 'Protege', text: 'Asigna el acceso mínimo necesario.' },
  { n: '03', icon: '◎', title: 'Colabora', text: 'Trabaja desde una fuente común.' },
  { n: '04', icon: '↶', title: 'Recupera', text: 'Conoce el historial y la papelera.' },
]

export function IntroductionSection() {
  return <section id="recorrido" className="section intro-section reveal-section">
    <div className="page-shell">
      <div className="intro-heading"><SectionTitle eyebrow="Tu ruta de aprendizaje" title="Cuatro módulos. Una forma más responsable de trabajar." text="Avanza por situaciones reales y aplica cada recomendación en tu trabajo diario." /></div>
      <div className="route-grid">{items.map((item) => <a href={`#/modulo/${['organizacion', 'seguridad', 'colaboracion', 'recuperacion'][Number(item.n) - 1]}`} className="route-card" key={item.n}>
        <span className="route-number">{item.n}</span><span className="route-icon" aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><span className="route-arrow" aria-hidden="true">→</span>
      </a>)}</div>
    </div>
  </section>
}

