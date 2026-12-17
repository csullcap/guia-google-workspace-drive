const sources = [
  ['Centro de ayuda de Google Drive', 'support.google.com/drive', 'https://support.google.com/drive/'],
  ['Centro de aprendizaje de Workspace', 'support.google.com/a/users', 'https://support.google.com/a/users/'],
  ['Ayuda de Documentos de Google', 'support.google.com/docs', 'https://support.google.com/docs/'],
  ['WCAG 2.2', 'w3.org/TR/WCAG22', 'https://www.w3.org/TR/WCAG22/'],
]
export function ResourcesSection() {
  return <section className="section resources"><div className="page-shell"><div className="resources-head"><span className="eyebrow">Fuentes oficiales</span><h2>Continúa aprendiendo</h2><p>Consulta siempre la documentación vigente y las políticas de tu institución.</p></div><div className="resource-list">{sources.map(([title, domain, href]) => <a key={href} href={href} target="_blank" rel="noreferrer"><span><b>{title}</b><small>{domain}</small></span><i aria-hidden="true">↗</i></a>)}</div></div></section>
}
