# Guía interactiva de buenas prácticas de Google Drive

Experiencia educativa para orientar el uso responsable de Google Drive con cuentas institucionales de Google Workspace. La presentación pública está separada del área de aprendizaje. Esta última utiliza una navegación lateral y muestra cada módulo de forma independiente. Incluye cuatro módulos, diez buenas prácticas, capturas con marcadores seleccionables y una evaluación local de diez preguntas.

## Navegación

- `#/inicio`: presentación, video, ruta de aprendizaje y fuentes.
- `#/modulo/organizacion`: módulo 1.
- `#/modulo/seguridad`: módulo 2.
- `#/modulo/colaboracion`: módulo 3.
- `#/modulo/recuperacion`: módulo 4.
- `#/evaluacion`: evaluación final.

En escritorio, los módulos se organizan en una barra lateral persistente. En móvil se reemplaza por un selector compacto para mantener disponible el contenido.

## Tecnologías

- React 19 + TypeScript y Vite 8
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- GSAP, ScrollTrigger y `@gsap/react`

## Ejecutar

```bash
npm install
npm run dev
```

Para crear una compilación optimizada:

```bash
npm run build
npm run preview
```

## Capturas reales

Guarda los WebP definitivos en `public/images/drive/`. El detalle de nombres, dimensiones y contenido está en [ASSETS_REQUERIDOS.md](./ASSETS_REQUERIDOS.md). Si un recurso falta, la interfaz muestra un marcador accesible con el nombre esperado.

## Configurar el video

Edita `src/config/media.ts` y coloca únicamente el identificador del video:

```ts
export const mediaConfig = {
  youtubeVideoId: 'IDENTIFICADOR',
}
```

El iframe de `youtube-nocookie.com` se crea solo cuando el usuario pulsa reproducir. Sin ID se muestra un marcador; no se utiliza ningún video de ejemplo.

## Accesibilidad

La implementación incluye navegación por teclado, enlace para saltar al contenido, foco visible, estructura semántica, cuestionario con `fieldset` y `legend`, mensajes de estado, alternativa operable a los recorridos animados y adaptación a `prefers-reduced-motion`. El cumplimiento WCAG 2.2 AA debe validarse nuevamente con las capturas y el video finales.

## Estado de validación

- `npm run build`: aprobado con Vite 8.4.4 (43 módulos transformados).
- `npm run lint`: aprobado sin errores ni advertencias de código.
- Las 14 capturas están incorporadas. La revisión por archivo y los ajustes pendientes están en [ASSETS_REQUERIDOS.md](./ASSETS_REQUERIDOS.md).
- El ID del video de YouTube está configurado. La transcripción sigue pendiente.
- Revisión visual automatizada: no completada porque el host de acceso al navegador no estuvo disponible en el entorno de desarrollo.
- Lighthouse, axe y pruebas con lectores de pantalla: pendientes de validación en el entorno publicado con recursos finales.
