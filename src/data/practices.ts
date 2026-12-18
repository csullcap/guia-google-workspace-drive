export type Practice = {
  id: number
  moduleId: string
  title: string
  objective: string
  summary: string
  image: string
  imageAlt: string
  steps: string[]
  tip: string
  story?: {
    label: string
    title: string
    text: string
    tone: 'blue' | 'green' | 'yellow'
    highlights: number[]
    capture?: { src: string; alt: string }
  }[]
}

export type LearningModule = {
  id: string
  number: string
  eyebrow: string
  title: string
  description: string
  practices: Practice[]
}

const practices: Practice[] = [
  {
    id: 1, moduleId: 'organizacion', title: 'Organiza correctamente archivos y carpetas',
    objective: 'Facilitar la localización y administración de la información institucional.',
    summary: 'Una estructura documental lógica reduce búsquedas innecesarias y permite que otras personas comprendan dónde guardar y encontrar cada archivo.',
    image: '/images/drive/organizacion-carpetas.webp', imageAlt: 'Estructura organizada de carpetas en Google Drive.',
    steps: ['Agrupa por área, proyecto, actividad o período.', 'Evita almacenar todo directamente en la raíz.', 'Usa pocos niveles y criterios consistentes.', 'Revisa y depura la estructura periódicamente.'],
    tip: 'Una ruta comprensible podría ser: Institución / Administración / Informes / 2026.',
  },
  {
    id: 2, moduleId: 'organizacion', title: 'Utiliza nombres descriptivos y estandarizados',
    objective: 'Facilitar la identificación y búsqueda de documentos.',
    summary: 'Los nombres deben explicar qué contiene el archivo sin necesidad de abrirlo. Una convención acordada mejora la búsqueda de todo el equipo.',
    image: '/images/drive/nombres-archivos.webp', imageAlt: 'Archivos de Drive con nombres descriptivos y consistentes.',
    steps: ['Incluye proyecto, tipo de documento y fecha.', 'Usa el formato AAAA-MM cuando corresponda.', 'Mantén la misma convención en el equipo.', 'Evita “final”, “final2”, “nuevo” o nombres ambiguos.'],
    tip: 'Mejor “Informe_Mantenimiento_2026-11.docx” que “Documento final 2.docx”.',
  },
  {
    id: 3, moduleId: 'organizacion', title: 'Crea y gestiona documentos directamente en Drive',
    objective: 'Aprovechar las herramientas integradas de Google Workspace.',
    summary: 'Desde el botón Nuevo puedes crear carpetas y documentos, o subir archivos, y organizarlos desde el primer momento.',
    image: '/images/drive/menu-nuevo.webp', imageAlt: 'Menú Nuevo de Google Drive con opciones para crear y subir archivos.',
    steps: ['Accede a Drive y selecciona “Nuevo”.', 'Elige carpeta, documento, hoja, presentación o subida.', 'Asigna un nombre descriptivo.', 'Ubica el elemento en la carpeta correspondiente.'],
    tip: 'Organizar al crear evita acumular documentos sin clasificar.',
  },
  {
    id: 4, moduleId: 'seguridad', title: 'Asigna correctamente los permisos de acceso',
    objective: 'Mantener el control sobre quién puede consultar o modificar documentos.',
    summary: 'Asigna el nivel mínimo necesario según la tarea. Las capacidades exactas pueden variar por tipo de archivo y por las políticas institucionales.',
    image: '/images/drive/permisos-acceso.webp', imageAlt: 'Ventana Compartir de Google Drive con selector de permisos.',
    steps: ['Abre la ventana Compartir.', 'Identifica la responsabilidad de cada persona.', 'Selecciona Lector, Comentarista o Editor.', 'Confirma destinatarios y permiso antes de enviar.'],
    tip: 'Un reglamento suele requerir lectura; un borrador para observaciones, comentarios; un informe en equipo, edición.',
    story: [
      { label: '01 · Consultar', title: 'Lector', text: 'Puede visualizar el contenido sin modificarlo.', tone: 'blue', highlights: [0] },
      { label: '02 · Opinar', title: 'Comentarista', text: 'Puede consultar y comentar en archivos compatibles.', tone: 'yellow', highlights: [1] },
      { label: '03 · Crear', title: 'Editor', text: 'Puede modificar el contenido y colaborar en su edición.', tone: 'green', highlights: [2] },
    ],
  },
  {
    id: 5, moduleId: 'seguridad', title: 'Elige correctamente cómo compartir',
    objective: 'Comprender las modalidades de acceso mediante enlaces.',
    summary: 'El tipo de enlace debe responder a una pregunta sencilla: ¿quién necesita realmente acceder? La disponibilidad depende de las políticas de Google Workspace.',
    image: '/images/drive/compartir-restringido.webp', imageAlt: 'Sección Acceso general de la ventana Compartir.',
    steps: ['Identifica a las personas destinatarias.', 'Selecciona la modalidad de acceso adecuada.', 'Verifica el permiso asociado al enlace.', 'Evita enlaces públicos innecesarios.'],
    tip: 'Tener un enlace no garantiza privacidad. Nunca publiques documentos confidenciales.',
    story: [
      { label: 'Más control', title: 'Restringido', text: 'Solo acceden las personas autorizadas. Ideal para documentación interna.', tone: 'blue', highlights: [0] },
      { label: 'Dentro de la institución', title: 'Organización', text: 'Usuarios de la organización pueden acceder si la política lo permite.', tone: 'green', highlights: [0, 1], capture: { src: '/images/drive/compartir-organizacion.webp', alt: 'Ventana Compartir con acceso de la organización y permiso Lector.' } },
      { label: 'Mayor exposición', title: 'Cualquier usuario que tenga el vínculo', text: 'Úsalo solo para material público y cuando esté permitido.', tone: 'yellow', highlights: [0, 1, 2], capture: { src: '/images/drive/compartir-publico.webp', alt: 'Ventana Compartir con acceso por vínculo, permiso Lector y botón Copiar vínculo.' } },
    ],
  },
  {
    id: 9, moduleId: 'seguridad', title: 'Revisa periódicamente los accesos compartidos',
    objective: 'Mantener el control sobre los usuarios autorizados.',
    summary: 'Los accesos dejan de ser necesarios cuando cambian los equipos o terminan los proyectos. Una revisión periódica reduce exposición innecesaria.',
    image: '/images/drive/administrar-accesos.webp', imageAlt: 'Lista de personas con acceso y controles para administrar permisos.',
    steps: ['Selecciona el archivo y abre Compartir.', 'Revisa personas, accesos externos y permisos.', 'Considera permisos heredados.', 'Modifica o retira accesos que ya no correspondan.'],
    tip: 'Incluye la revisión de accesos en el cierre de cada proyecto.',
  },
  {
    id: 10, moduleId: 'seguridad', title: 'Protege la información institucional',
    objective: 'Promover el tratamiento responsable de los documentos institucionales.',
    summary: 'La seguridad también depende de decisiones cotidianas: utilizar cuentas autorizadas, verificar destinatarios y respetar las políticas de conservación.',
    image: '/images/drive/compartir-publico.webp', imageAlt: 'Opciones de acceso mediante enlace en Google Drive.',
    steps: ['Protege la información confidencial.', 'Verifica destinatarios antes de compartir.', 'Usa cuentas institucionales autorizadas.', 'Elimina documentos solo cuando corresponda.'],
    tip: 'Antes de copiar un enlace, confirma contenido, audiencia y permiso.',
  },
  {
    id: 6, moduleId: 'colaboracion', title: 'Utiliza adecuadamente las unidades compartidas',
    objective: 'Favorecer la continuidad de los documentos de equipos institucionales.',
    summary: 'Mi unidad organiza archivos bajo responsabilidad individual; las unidades compartidas permiten que la documentación pertenezca al equipo.',
    image: '/images/drive/unidades-compartidas.webp', imageAlt: 'Unidad compartida de Google Drive con carpetas de un equipo.',
    steps: ['Usa unidades compartidas para documentación de equipos.', 'Mantén una estructura comprensible.', 'Administra miembros y roles con cuidado.', 'Evita depender exclusivamente de una cuenta personal.'],
    tip: 'Su disponibilidad depende de la edición y de la configuración institucional.',
    story: [
      { label: 'Responsabilidad individual', title: 'Mi unidad', text: 'Usa este espacio para los archivos de trabajo bajo tu responsabilidad.', tone: 'blue', highlights: [0, 1], capture: { src: '/images/drive/mi-unidad.webp', alt: 'Mi unidad seleccionada en la barra lateral, con carpetas y archivos en cuadrícula.' } },
      { label: 'Continuidad institucional', title: 'Unidad compartida', text: 'Los archivos permanecen con el equipo aunque cambien sus integrantes.', tone: 'green', highlights: [0, 1] },
      { label: 'Permisos del equipo', title: 'Miembros y roles', text: 'El panel Detalles muestra quién tiene acceso. Abre Administrar miembros para revisar qué rol tiene cada integrante.', tone: 'yellow', highlights: [2, 3] },
    ],
  },
  {
    id: 7, moduleId: 'colaboracion', title: 'Colabora en documentos de forma ordenada',
    objective: 'Aprovechar la edición conjunta sin perder claridad ni control.',
    summary: 'Comentarios, sugerencias e historial permiten coordinar aportes sin crear múltiples copias del mismo documento.',
    image: '/images/drive/colaboracion-documentos.webp', imageAlt: 'Documento de Google con el panel de comentarios abierto y filtrado por hilos resueltos.',
    steps: ['Trabaja sobre una fuente compartida.', 'Usa comentarios para preguntas y asignaciones.', 'Usa sugerencias cuando los cambios deban revisarse.', 'Resuelve comentarios y comunica decisiones.'],
    tip: 'Evita enviar copias sucesivas: centraliza la colaboración en el documento autorizado.',
  },
  {
    id: 8, moduleId: 'recuperacion', title: 'Usa el historial de versiones y la papelera',
    objective: 'Consultar cambios y recuperar información cuando sea posible.',
    summary: 'El historial ayuda a revisar o restaurar versiones en archivos compatibles; la papelera permite recuperar elementos eliminados mientras sigan disponibles.',
    image: '/images/drive/historial-versiones.webp', imageAlt: 'Historial de versiones abierto en un Documento de Google.',
    steps: ['Abre el historial de versiones del archivo compatible.', 'Compara fechas, autores y cambios.', 'Restablece una versión solo después de verificarla.', 'Para archivos eliminados, revisa la Papelera y selecciona Restablecer.'],
    tip: 'La recuperación depende del tipo de archivo, permisos, políticas y plazos de conservación.',
    story: [
      { label: '01 · Investigar', title: 'Consulta el historial', text: 'Revisa cuándo cambió el documento y quién participó.', tone: 'blue', highlights: [0] },
      { label: '02 · Verificar', title: 'Compara versiones', text: 'Confirma que la versión elegida contiene la información necesaria.', tone: 'yellow', highlights: [1] },
      { label: '03 · Recuperar una versión', title: 'Restablece la versión', text: 'Selecciona Restablecer esta versión después de comprobar el contenido.', tone: 'green', highlights: [2] },
      { label: '04 · Recuperar un archivo', title: 'Revisa la papelera', text: 'Selecciona el archivo, abre su menú de tres puntos y elige Restablecer.', tone: 'blue', highlights: [0, 1, 2], capture: { src: '/images/drive/papelera-drive.webp', alt: 'Papelera de Mi unidad con un archivo seleccionado y la opción Restablecer visible en su menú.' } },
    ],
  },
]

export const modules: LearningModule[] = [
  { id: 'organizacion', number: '01', eyebrow: 'Orden para encontrar', title: 'Organización y gestión documental', description: 'Construye un sistema comprensible desde el nombre del archivo hasta la estructura de carpetas.', practices: practices.filter((p) => p.moduleId === 'organizacion') },
  { id: 'seguridad', number: '02', eyebrow: 'Acceso con intención', title: 'Seguridad y permisos de acceso', description: 'Decide quién puede acceder, qué puede hacer y durante cuánto tiempo.', practices: practices.filter((p) => p.moduleId === 'seguridad') },
  { id: 'colaboracion', number: '03', eyebrow: 'Un solo equipo', title: 'Colaboración y unidades compartidas', description: 'Coordina el trabajo sin duplicar documentos ni depender de una sola persona.', practices: practices.filter((p) => p.moduleId === 'colaboracion') },
  { id: 'recuperacion', number: '04', eyebrow: 'Cambios bajo control', title: 'Control y recuperación', description: 'Revisa cambios y conoce las opciones disponibles para recuperar información.', practices: practices.filter((p) => p.moduleId === 'recuperacion') },
]

