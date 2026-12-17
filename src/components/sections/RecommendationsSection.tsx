import { SectionTitle } from '../ui/SectionTitle'

const reminders = [
  ['⌁', 'Organiza', 'Usa estructuras simples y revisables.'], ['Aa', 'Nombra con claridad', 'Haz que el archivo se explique solo.'],
  ['◇', 'Comparte con intención', 'Elige audiencia y permiso conscientemente.'], ['✓', 'Verifica accesos', 'Retira permisos cuando ya no correspondan.'],
  ['◎', 'Trabaja en equipo', 'Centraliza aportes, comentarios y decisiones.'], ['↶', 'Conoce la recuperación', 'Revisa versiones y papelera antes de actuar.'],
]

export function RecommendationsSection() {
  return <section className="section reminders reveal-section"><div className="page-shell">
    <SectionTitle eyebrow="Para llevar contigo" title="Buenas prácticas que debes recordar" text="Seis decisiones sencillas que hacen una gran diferencia." align="center" />
    <div className="reminder-grid">{reminders.map(([icon, title, text]) => <article key={title}><span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>
}

