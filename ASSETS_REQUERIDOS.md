# Inventario de capturas requeridas

Las capturas deben provenir de la interfaz real de Google Drive, estar anonimizadas y no contener información personal, confidencial ni credenciales. Se guardan en `public/images/drive/` en formato WebP. Mientras falten, la aplicación muestra un marcador claramente identificado; no se usan imágenes inventadas.

| Recurso | Uso | Dimensiones | Estado | Elementos que deben verse |
|---|---|---:|---|---|
| `drive-principal.webp` | Portada | 1600×900 | Recapturar o anonimizar | Se ven Nuevo, búsqueda, Mi unidad y las sugerencias. Las miniaturas muestran documentos institucionales y aparece una foto de perfil. Usar archivos de demostración. |
| `organizacion-carpetas.webp` | Práctica 1 | 1600×900 | Control visible | La ruta y las subcarpetas sirven para explicar la jerarquía. Usar nombres de demostración y ocultar la identificación de cuenta si corresponde. |
| `nombres-archivos.webp` | Práctica 2 | 1400×800 | Control visible | Se ven más de cinco PDF con nombre, número, año y fecha de modificación. El nombre ambiguo del ejemplo se explica en texto. |
| `menu-nuevo.webp` | Práctica 3 | 1000×800 | Control visible | Se ven Carpeta nueva, Subir archivo o carpeta y las tres apps. Conviene cerrar el submenú «Más» para centrar la atención. |
| `permisos-acceso.webp` | Práctica 4 | 1200×900 | Anonimizar | Se ven Lector, Comentarista, Editor y Quitar acceso. Sustituir correos y cuentas visibles por ejemplos ficticios. |
| `compartir-restringido.webp` | Práctica 5 | 1200×900 | Anonimizar | Se ve Acceso general con Restringido. Sustituir correos y cuentas visibles. |
| `compartir-organizacion.webp` | Práctica 5 | 1200×900 | Anonimizar | Se ve la modalidad de organización y el rol Lector. Los correos de colaboradores todavía identifican el dominio institucional. |
| `compartir-publico.webp` | Prácticas 5 y 10 | 1200×900 | Anonimizar | Se ven Cualquier usuario que tenga el vínculo, Lector y Copiar vínculo. Sustituir correos y usar un archivo de demostración. |
| `administrar-accesos.webp` | Práctica 9 | 1200×900 | Anonimizar | Se ven el selector abierto y Quitar acceso. Sustituir los correos y las cuentas visibles. |
| `mi-unidad.webp` | Práctica 6 | 1400×900 | Revisar miniaturas | Se ven Mi unidad seleccionada, el encabezado, carpetas y archivos. Sustituir las miniaturas de archivos institucionales por ejemplos. |
| `unidades-compartidas.webp` | Práctica 6 | 1400×900 | Complementar roles | Se ven Administrar miembros y el panel Detalles con Usuarios con acceso. Para mostrar los roles concretos, agregar el panel de administración abierto con miembros ficticios. |
| `colaboracion-documentos.webp` | Práctica 7 | 1600×900 | Complementar sugerencias | Se ve el panel de comentarios con el filtro Resueltos y un hilo cerrado. Para enseñar sugerencias, agregar un cambio sugerido con su tarjeta de revisión en un documento de ejemplo. |
| `historial-versiones.webp` | Práctica 8 | 1400×900 | Recapturar con un documento de ejemplo | Se ven fechas, autores y Restablecer esta versión. Sustituir el manual y ocultar el enlace a un sistema institucional. |
| `papelera-drive.webp` | Práctica 8 | 1400×900 | Control visible | Se ve la fila seleccionada y la opción «Restablecer» en su menú. Usar nombres de archivo de demostración antes de publicar. |

Los rectángulos se configuran en `src/data/captureHighlights.ts`. Al reemplazar una captura, conservar el encuadre o recalibrar sus coordenadas y dimensiones antes de publicar.

## Privacidad y producción

- Usar cuentas y archivos de demostración.
- Anonimizar dominios, correos y nombres cuando sea necesario.
- Mantener legibles los controles destacados por los marcadores.
- Exportar con compresión moderada, conservando la relación de aspecto.
- Si la opción de organización no está disponible, documentar la limitación sin cambiar políticas administrativas.
