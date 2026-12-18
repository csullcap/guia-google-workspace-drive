type Highlight = [x: number, y: number, width: number, height: number, label: string]
type Capture = { size: [number, number]; highlights: Highlight[] }

// Coordenadas en píxeles de las capturas revisadas, con origen arriba a la izquierda.
// Recalibrar si cambia el encuadre de un archivo.
const captures: Record<string, Capture> = {
  'drive-principal.webp': { size: [1600, 900], highlights: [
    [8, 77, 129, 67, 'Nuevo · Crea carpetas y documentos o sube archivos.'],
    [473, 161, 920, 58, 'Buscar en Drive · Encuentra un archivo por su nombre.'],
    [14, 283, 132, 30, 'Mi unidad · Abre tu espacio de trabajo.'],
  ] },
  'organizacion-carpetas.webp': { size: [1600, 900], highlights: [
    [288, 91, 695, 39, 'Ruta · Identifica la carpeta actual y los niveles superiores.'],
    [310, 252, 488, 97, 'Subcarpetas · Cada procedimiento tiene su propio espacio.'],
  ] },
  'nombres-archivos.webp': { size: [1400, 800], highlights: [
    [34, 180, 276, 145, 'Nombres de archivo · Las actas repiten el tipo, el número consecutivo y el año.'],
    [825, 135, 194, 195, 'Fecha de modificación · Es un dato distinto del año incluido en el nombre.'],
  ] },
  'menu-nuevo.webp': { size: [1000, 800], highlights: [
    [24, 88, 204, 36, 'Carpeta nueva · Organiza archivos por tema o proyecto.'],
    [24, 139, 207, 73, 'Subir archivo o carpeta · Incorpora material existente.'],
    [24, 229, 333, 108, 'Documentos, Hojas de cálculo y Presentaciones · Elige el formato que necesitas.'],
  ] },
  'permisos-acceso.webp': { size: [1200, 900], highlights: [
    [505, 484, 74, 32, 'Lector · Permite consultar el contenido.'],
    [506, 537, 131, 32, 'Comentarista · Permite comentar en archivos compatibles.'],
    [469, 578, 295, 58, 'Editor · La marca azul indica el permiso seleccionado en este ejemplo.'],
  ] },
  'compartir-restringido.webp': { size: [1200, 900], highlights: [
    [321, 531, 537, 89, 'Restringido · El vínculo solo funciona para las personas que ya tienen acceso.'],
  ] },
  'compartir-organizacion.webp': { size: [1200, 900], highlights: [
    [306, 535, 383, 74, 'Organización · Pueden abrirlo los usuarios del grupo que tengan el vínculo.'],
    [717, 551, 91, 35, 'Lector · Es el permiso asignado a quienes acceden con el vínculo.'],
  ] },
  'compartir-publico.webp': { size: [1200, 900], highlights: [
    [337, 540, 404, 76, 'Acceso por vínculo · Cualquier usuario de Internet que lo tenga puede abrirlo.'],
    [750, 560, 94, 34, 'Lector · El vínculo concede permiso de lectura.'],
    [340, 642, 185, 52, 'Copiar vínculo · Revisa el alcance del acceso antes de copiarlo.'],
  ] },
  'administrar-accesos.webp': { size: [1200, 900], highlights: [
    [342, 247, 250, 30, 'Personas que tienen acceso · Aquí empieza la lista de colaboradores.'],
    [759, 352, 91, 39, 'Selector de permiso · Abre el menú junto al rol de la persona.'],
    [512, 693, 138, 39, 'Quitar acceso · Disponible en el menú abierto de ese colaborador.'],
  ] },
  'mi-unidad.webp': { size: [1400, 900], highlights: [
    [5, 281, 249, 40, 'Mi unidad · La selección azul indica el espacio que estás viendo.'],
    [288, 241, 1091, 63, 'Carpetas de Mi unidad · Abre una para consultar su contenido.'],
  ] },
  'unidades-compartidas.webp': { size: [1400, 900], highlights: [
    [19, 315, 217, 34, 'Unidades compartidas · Accede a los espacios de equipo desde la barra lateral.'],
    [380, 101, 230, 69, 'Nombre de la unidad y cantidad de miembros.'],
    [622, 89, 179, 36, 'Administrar miembros · Abre la gestión de integrantes.'],
    [1042, 423, 303, 220, 'Usuarios con acceso · El panel Detalles muestra quién tiene acceso y un botón para administrarlo.'],
  ] },
  'historial-versiones.webp': { size: [1400, 900], highlights: [
    [1149, 87, 243, 447, 'Historial de versiones · Consulta fechas y autores en el panel derecho.'],
    [1152, 204, 238, 64, 'Versión del 30 de julio · Coincide con la fecha mostrada en la barra superior.'],
    [181, 8, 180, 42, 'Restablecer esta versión · Recupera la versión que estás consultando.'],
  ] },
  'papelera-drive.webp': { size: [1400, 900], highlights: [
    [5, 526, 250, 39, 'Papelera · Abre la lista de archivos eliminados.'],
    [1325, 306, 35, 36, 'Menú de tres puntos · Pertenece a la fila seleccionada en azul.'],
    [971, 441, 348, 39, 'Restablecer · Recupera el archivo seleccionado desde el menú.'],
  ] },
  'colaboracion-documentos.webp': { size: [1600, 900], highlights: [
    [1339, 144, 116, 38, 'Resueltos · Filtra los comentarios que ya se atendieron.'],
    [1342, 215, 235, 240, 'Comentario resuelto · El hilo indica cuándo se marcó como resuelto y cómo reabrirlo.'],
  ] },
}

export function getCapture(src: string) {
  return captures[src.split('/').pop() ?? '']
}
