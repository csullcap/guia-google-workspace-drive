# Guía interactiva de buenas prácticas de Google Drive

Landing educativa de una sola página para orientar el uso responsable de Google Drive con cuentas institucionales de Google Workspace. Incluye cuatro módulos, diez buenas prácticas, recorridos visuales con GSAP y una evaluación local de diez preguntas.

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

- Compilación de producción y lint: consultar el reporte de la última entrega.
- Capturas auténticas: pendientes de incorporación.
- Video y transcripción: pendientes del ID y contenido definitivos.
- Lighthouse, axe y pruebas con lectores de pantalla: pendientes de validación en el entorno publicado con recursos finales.
