# Aprendizajes

Registra aquí aprendizajes reales del proyecto y del flujo multi-agente (errores evitados, ajustes de checks o criterios para subir nivel de autonomía).

- **`photos.json` vacío:** `npm run build` sin credenciales, o con R2 caído, borra el catálogo (881 fotos). Restaurar con `git checkout -- src/data/photos.json`.
- **Pruebas que fallan con `ENOENT` en `dist/`:** falta compilar o `dist/` es de otra rama. Ejecutar `npx astro build` antes de `npm test`.
- **`astro check` pide instalar `@astrojs/check`:** `node_modules` está desactualizado. Ejecutar `npm ci`. Sin terminal interactiva no avisa: se queda esperando.
- **Sitio sin estilos en Hostinger:** faltó subir `_astro/` o quedó en otra carpeta.
- **SVG con `foreignObject`:** Safari en iOS lo desalineó en el croquis; usar una imagen rasterizada.
- **Cambios en JSON que no aparecen en desarrollo:** reiniciar el servidor.
