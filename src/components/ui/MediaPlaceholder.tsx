import { useState } from 'react'
import { getCapture } from '../../data/captureHighlights'

type Props = { src: string; alt: string; label?: string; className?: string; highlights?: number[] }

export function MediaPlaceholder({ src, alt, label = 'Captura real pendiente', className = '', highlights }: Props) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>('loading')
  const [selection, setSelection] = useState<{ region: string; group: string } | null>(null)
  const missing = status === 'missing'
  const capture = getCapture(src)
  const [width, height] = capture?.size ?? [1600, 900]
  const regions = capture?.highlights.filter((_, index) => !highlights || highlights.includes(index))
  const group = highlights?.join(',') ?? 'all'
  const selected = selection?.group === group ? selection.region : undefined

  return <figure className={`capture ${className}`}>
    <div className="media-frame" style={{ aspectRatio: `${width} / ${height}` }}>
    {!missing && <img src={src} alt={alt} width={width} height={height} loading="lazy" onLoad={() => setStatus('ready')} onError={() => setStatus('missing')} />}
    <div className="capture-overlay" aria-hidden="true">
    {status === 'ready' && regions?.map(([x, y, w, h, name], index) => (
      <span className={`capture-highlight${y / height < .07 ? ' capture-highlight-near-top' : ''}${selected === name ? ' is-selected' : ''}`} hidden={Boolean(selected && selected !== name)} key={name} style={{
        left: `${x / width * 100}%`, top: `${y / height * 100}%`,
        width: `${w / width * 100}%`, height: `${h / height * 100}%`,
      }}><span>{index + 1}</span></span>
    ))}
    </div>
    {missing && <div className="media-missing" role="img" aria-label={`${alt} Recurso todavía no disponible.`}>
      <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="placeholder-icon" aria-hidden="true">⌁</span>
      <strong>{label}</strong>
      <small>{src.replace('/images/drive/', '')}</small>
      <p>Incorpora aquí la captura auténtica, anonimizada y en alta resolución.</p>
    </div>}
    </div>
    {status === 'ready' && regions && <figcaption className="capture-caption">
      <ol className="capture-legend" aria-label="Marcadores de la captura">
        {regions.map(([, , , , name], index) => <li key={name}>
          {regions.length > 1 ? <button type="button" aria-pressed={selected === name} onClick={() => setSelection(selected === name ? null : { region: name, group })}>
            <span className="capture-number" aria-hidden="true">{index + 1}</span>{name}
          </button> : <div><span className="capture-number" aria-hidden="true">{index + 1}</span>{name}</div>}
        </li>)}
      </ol>
      <a href={src} target="_blank" rel="noreferrer">Ver captura ampliada <span className="sr-only">(abre en otra pestaña)</span>↗</a>
    </figcaption>}
  </figure>
}

