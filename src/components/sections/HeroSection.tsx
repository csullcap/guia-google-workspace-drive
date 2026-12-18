import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function HeroSection() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced) return
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-kicker', { y: 18, opacity: 0 })
      .from('.hero h1', { y: 36, opacity: 0, duration: .8 }, '-=.15')
      .from('.hero-copy', { y: 24, opacity: 0 }, '-=.4')
      .from('.hero-actions > *', { y: 18, opacity: 0, stagger: .1 }, '-=.35')
      .from('.hero-visual', { x: 42, opacity: 0, scale: .97, duration: .9 }, '-=.65')
      .from('.trust-row > *', { opacity: 0, y: 10, stagger: .08 }, '-=.3')
  }, { scope: root, dependencies: [reduced] })

  return <section ref={root} className="hero" id="inicio">
    <div className="hero-grid page-shell">
      <div className="hero-content">
        <span className="hero-kicker"><i aria-hidden="true" /> Guía interactiva · Google Workspace</span>
        <h1>Tu Drive, <span>organizado.</span><br />Tu información, <em>segura.</em></h1>
        <p className="hero-copy">Aprende a gestionar documentos, compartir información y colaborar de manera eficiente con tu cuenta institucional.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#/modulo/organizacion">Comenzar los módulos <span aria-hidden="true">→</span></a>
          <a className="button button-secondary" href="#/inicio?seccion=video"><span className="play-mini" aria-hidden="true">▶</span> Ver video</a>
        </div>
        <div className="trust-row" aria-label="Características de la guía">
          <span><b aria-hidden="true">✓</b> 10 buenas prácticas</span><span><b aria-hidden="true">✓</b> Evaluación final</span><span><b aria-hidden="true">✓</b> Sin registro</span>
        </div>
      </div>
      <div className="hero-visual">
        <MediaPlaceholder src="/images/drive/drive-principal.webp" alt="Pantalla principal de Google Drive con navegación, carpetas y archivos." label="Captura principal pendiente" />
        <div className="hero-notes">
          <div className="hero-note"><span aria-hidden="true">↳</span><div><b>Empieza con orden</b><small>Estructura clara y consistente</small></div></div>
          <div className="hero-note note-access"><span aria-hidden="true">✓</span><div><b>Acceso verificado</b><small>Comparte solo con quien corresponde</small></div></div>
        </div>
      </div>
    </div>
    <a href="#/inicio?seccion=video" className="scroll-cue"><span aria-hidden="true">↧</span> Conoce la propuesta</a>
  </section>
}

