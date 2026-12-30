# Pendiente de revisión para eliminar

Material de diseño de CONAJEBA 2026 apartado el 2026-12-28. **El sitio no usa nada de esta carpeta.** No eliminar sin confirmación del responsable del proyecto.

| Archivo | Contenido | Estado |
|---|---|---|
| `gallery.pen` | Diseño de la galería de fotos anterior | Completo; usa las tres imágenes de `images/` |
| `images/image.png`, `image-1.png`, `image-2.png` | Imágenes de `gallery.pen` | Mantener junto a él |
| `logos.pen` | Lona «Como el Alba» en vectores | Le faltan sus 5 imágenes de referencia |
| `untitled.pen` | Prueba con dos artes del congreso | Le faltan sus 2 imágenes; sin ellas no tiene contenido |

Las imágenes faltantes se eliminaron en la misma limpieza y siguen en Git, en el commit `4897aec`. Ejemplo, desde la raíz del repositorio:

```bash
git restore --source=4897aec -- "images/Mesa de trabajo 23.jpeg"
```
