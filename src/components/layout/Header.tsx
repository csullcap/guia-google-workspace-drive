import { useEffect, useState } from 'react'

const links = [
  ['organizacion', 'Organización'], ['seguridad', 'Seguridad'], ['colaboracion', 'Colaboración'],
  ['recuperacion', 'Recuperación'], ['evaluacion', 'Evaluación'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return <header className="site-header">
    <div className="nav-shell">
      <a className="brand" href="#inicio" aria-label="Guía Drive, ir al inicio">
        <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span>Guía <b>Drive</b></span>
      </a>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
      <nav id="main-nav" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#recorrido" onClick={() => setOpen(false)}>Explorar la guía <span aria-hidden="true">→</span></a>
      </nav>
    </div>
  </header>
}

