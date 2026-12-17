type Props = { eyebrow: string; title: string; text?: string; align?: 'left' | 'center' }
export function SectionTitle({ eyebrow, title, text, align = 'left' }: Props) {
  return <div className={`section-title ${align === 'center' ? 'is-center' : ''}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div>
}

