# Instrucciones para agentes

Fuente única de reglas del proyecto para cualquier agente. `CLAUDE.md` y `GEMINI.md` solo apuntan aquí. Mantener corto y cargar solo la referencia que necesite la tarea.

## Qué leer

| Documento | Cuándo |
|---|---|
| `PRODUCT.md` | Alcance, audiencia y decisiones de producto. |
| `docs/memory/context.md` | Estado actual, mapa del repositorio y comandos. Leer siempre. |
| `docs/memory/architecture.md` | Antes de tocar datos, contratos, imágenes o build. |
| `docs/memory/decisions.md` y `learnings.md` | Decisiones vigentes y errores ya conocidos. |
| `docs/memory/roster.yaml` | Solo si se reparte trabajo entre varios agentes. |
| `unbj-page.marca.md` y `docs/portal-unbj/v2/README.md` | Antes de cambiar interfaz, textos o movimiento. |
| `docs/tasks/<slug>/` | Expediente de cada tarea. La activa es `portal-unbj-v2`; empezar por `03-estado.md`. |

Son históricos y no describen el sitio actual: `.agents/AGENTS.md` y `BITACORA.md`. `pendiente-revision/` guarda diseños por eliminar: no usarlos ni borrarlos sin confirmación.

## Reglas

- Revisar `git status` primero y conservar los cambios ajenos.
- **No ejecutar `npm run build` ni `npm run sync-photos` sin credenciales de R2**: vacían `src/data/photos.json`. Usar `npx astro build`.
- No publicar datos provisionales. Los ejemplos van en `src/data/portal/demo.ts`; `prod.ts` solo lleva contenido confirmado.
- Antes de dar por terminado un cambio: `npm run typecheck`, `npx astro build` y `npm test`, en ese orden (las pruebas leen `dist/`).
- Integrar en `main`, hacer push, desplegar o tocar Hostinger, R2, DNS o credenciales requiere permiso expreso.
- Expedientes en `docs/tasks/<slug>/`. Al cerrar una tarea, pasar a `docs/memory/` solo lo duradero (3–5 líneas).
- Rutas relativas a la raíz en la documentación, nunca absolutas de un equipo.
