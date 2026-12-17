import { useState } from 'react'
import { mediaConfig } from '../../config/media'
import { SectionTitle } from '../ui/SectionTitle'

export function VideoSection() {
  const [play, setPlay] = useState(false)
  const id = mediaConfig.youtubeVideoId.trim()
  return <section id="video" className="section video-section reveal-section">
    <div className="page-shell narrow">
      <SectionTitle eyebrow="Antes de comenzar" title="¿Por qué importa usar bien Google Drive?" text="Una buena gestión documental protege la información y hace que el trabajo en equipo sea más simple." align="center" />
      <div className="video-card">
        {id && play ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title="Video: importancia de utilizar correctamente Google Drive" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> :
          <div className="video-preview">
            <div className="video-grid" aria-hidden="true" />
            {id ? <button className="play-button" onClick={() => setPlay(true)} type="button"><span aria-hidden="true">▶</span><b>Reproducir video</b></button> : <div className="video-empty"><span aria-hidden="true">▶</span><strong>Video listo para configurar</strong><p>Agrega el ID de YouTube en <code>src/config/media.ts</code>.</p></div>}
          </div>}
      </div>
      {id && <a className="text-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Abrir directamente en YouTube ↗</a>}
      <details className="transcript"><summary>Consultar transcripción</summary><p>La transcripción se incorporará junto con el video definitivo.</p></details>
    </div>
  </section>
}
