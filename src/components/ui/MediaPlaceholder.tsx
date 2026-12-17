import { useState } from 'react'

type Props = { src: string; alt: string; label?: string; className?: string }

export function MediaPlaceholder({ src, alt, label = 'Captura real pendiente', className = '' }: Props) {
  const [missing, setMissing] = useState(false)
  return <div className={`media-frame ${className}`}>
    {!missing && <img src={src} alt={alt} loading="lazy" onError={() => setMissing(true)} />}
    {missing && <div className="media-missing" role="img" aria-label={`${alt} Recurso todavía no disponible.`}>
      <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="placeholder-icon" aria-hidden="true">⌁</span>
      <strong>{label}</strong>
      <small>{src.replace('/images/drive/', '')}</small>
      <p>Incorpora aquí la captura auténtica, anonimizada y en alta resolución.</p>
    </div>}
  </div>
}

