# Proyecto: portafolio de Wilbert Cárdenas

- Qué es: portafolio profesional (Next.js 16 App Router, React 19, TypeScript, Tailwind 3.4 — rediseñado 2026-12: sin GSAP ni Spline) en `~/Projects/pagina personal`.
- Autor: Wilbert Junior Cárdenas Alejo — Ingeniero de Sistemas, Cusco, Perú. DevOps/infraestructura Linux, IA aplicada, full stack, diseño/3D.
- Secciones (anclas): Inicio, Perfil, Habilidades, Proyectos, Certificaciones (Google Drive), Contacto, en `app/sections/`.

## Comandos

```bash
source ./entorno.sh          # activa node/npm locales del proyecto
npm run type-check
npm run lint
npm run build
npm start                    # http://localhost:3000 (no dejar en segundo plano)
```

- Certificaciones (fetch server-side desde `app/lib/drive.ts`): usa `GOOGLE_API_KEY` (server-only, recomendado) con fallback temporal a `NEXT_PUBLIC_GOOGLE_API_KEY`, y `NEXT_PUBLIC_DRIVE_FOLDER_ID`, desde `.env.local` (ignorado por git). No lo borres ni lo subas. Ver `.env.example`.
- El CV está en `cv/CV_Wilbert_Cardenas_DevOps_AI_IT.tex`.
- Si el puerto 3000 está ocupado y no es tuyo, no mates procesos ajenos; avisa.

## Reglas de UI

- OBLIGATORIO cargar `@antislop-design` y `@frontend-design` antes de tocar UI y seguir el protocolo de `.opencode/skills/portfolio-redesign/SKILL.md`.
- El proyecto está siendo rediseñado de cero para quitar el aspecto de contenido generado por IA. No hagas retoques cosméticos: si un encargo pide "mejorar", forma parte del rediseño.
- Prohibido: morado/índigo/violeta como acento, gradientes de texto, glass navbar, hover:scale, pills decorativas, emojis como iconos, grid idéntico de 3 tarjetas, sombras glow, animaciones porque sí, Inter/Geist como display.
- No inventes contenido: ni cifras, ni clientes, ni testimonios, ni logos, ni enlaces. Todo sale del repo (`app/sections`, `cv/`) o del usuario. Las métricas contradictorias (6+ vs 4+ años; 30+/50+/15+ sin fuente) se eliminan o se justifican.
- Español directo y específico. Sin copy de relleno ("apasionado por...", "transformando ideas...").
- Usa subagentes independientes siempre que toques código o diseño: `code-reviewer`, `typescript-reviewer`, `react-reviewer`, `a11y-architect`, `performance-optimizer`, `e2e-runner`. Un agente no puede aprobar solo su propio cambio.
- Verifica con evidencia antes de decir "terminado": `npm run type-check`, `npm run lint`, `npm run build`, capturas en navegador y auditoría AntiSlopUI con PASS/FAIL/N-A/UNVERIFIED. Sin capturas y sin auditoría, no está terminado.
- Al terminar, deja el puerto 3000 libre (no dejes servidores en segundo plano) y no hagas `git push` salvo petición expresa.

## Reglas generales

- Responde siempre en español, claro y conciso.
- Lee los archivos del disco antes de opinar o editar; no confíes en lecturas viejas.
- No dejes procesos en segundo plano (puerto 3000 libre al terminar) y no hagas `git push` salvo petición expresa.
- Al terminar una tarea, anota decisiones y pendientes en este archivo (secciones "Decisiones" y "Pendientes").

## Decisiones

- 2026-12-31: **Traducción rota SOLO en Vercel (segunda causa raíz)**: con `requestLocale` el build de Vercel resolvía todos los idiomas como "es" (el `cache()` de React compartía la config entre páginas del SSG; la primera página "envenenaba" la caché). Fix: `getMessages({ locale })` explícito en el layout. Verificado EN PRODUCCIÓN: los 8 idiomas traducen (24/24 marcadores en personal-page-cv.vercel.app).
- 2026-12-31: **Traducción COMPLETA del contenido**: 206 claves i18n consistentes en los 8 idiomas (hero servicios/ficha, perfil áreas/logros/experiencia/educación/métricas, skills categorías/usos, proyectos soluciones/ítems/behance/filtros, certificaciones con ICU plurales, contact). Ya no queda texto duro en español fuera de los `TEXTS` de respaldo.
- 2026-12-31: `drive.ts`: el ID de la carpeta pública queda como respaldo en código (no es secreto) para que falte menos; la clave API NO se hardcodea (repo público). En el build de Vercel `totalCerts=0` → falta `GOOGLE_API_KEY` en las env vars de Vercel (la clave funciona: probada contra la API de Drive).
- 2026-12-31: **i18n arreglado (bug raíz)**: `i18n/request.ts` usaba el parámetro `locale` de `getRequestConfig`, que es un override explícito siempre vacío; el locale real llega por `requestLocale`. Por eso TODOS los idiomas caían en español. Corregido y verificado en los 8 idiomas (es/en/pt/de/it/ru/zh/ja) con build de producción.
- 2026-12-31: Traducciones vía `useTranslations` dentro de cada sección (componentes cliente) + `NextIntlClientProvider` en `app/[locale]/layout.tsx` con `locale` y `messages`. El namespace `nav` traduce pestañas y aria-labels; `common.saltarContenido` traduce el skip-link. Restaurado el drawer móvil (`#menu-movil`) que se había perdido en Portfolio.tsx.
- 2026-12-31: Mensajes canónicos en `i18n/messages/*.json` (46+12 claves, namespaces: hero/profile/skills/projects/certifications/contact/nav/common). Eliminado el directorio raíz `messages/` (esquema viejo sin referencias; recuperable del commit ba3defd). Claves corregidas en de (`operatingSystems`) e it (`certifications`); creados `zh.json` y reescritos `ru`/`ja` limpios.
- 2026-12-31: `app/lib/drive.ts` ahora loggea la causa real de fallo (`[drive] Sin credenciales: ...` o `[drive] Error al cargar ...`) para diagnosticar Vercel desde los logs del build.
- 2026-12-26: añadidas `.opencode/instructions/design.md` (reglas anti-slop siempre activas) y `.opencode/opencode.json` (`instructions`).
- 2026-12-26: **Rediseño completo ejecutado y verificado.** Tema oscuro profesional "ficha técnica de un sistema" (paper `#F8FAFC`, ink `#0F172A`, brand slate `#334155`), display Bricolage Grotesque + cuerpo Inter. Single-page con 6 anclas (`#inicio`, `#perfil`, `#habilidades`, `#proyectos`, `#certificaciones`, `#contacto`), todo server-rendered; único componente cliente: `components/Portfolio.tsx` (menú móvil). GitHub y Drive fetch server-side con revalidate y fallback estático (`app/lib/github.ts`, `app/lib/drive.ts`). Métricas reales del CV con fuente declarada en `app/lib/content.ts`. Eliminados gsap, @splinetool/*, @tailwindcss/postcss y los componentes muertos (Home, SplitText, SplineViewer, SplineTarjeta1, types). Documentación completa en `docs/rediseno/` (00-auditoría, 01-diseno, 02-informe, 03-auditoria-final + 22 capturas). Auditoría AntiSlopUI final: **PASS 0 P0 / 0 HIGH**; type-check, lint y build verdes; 0 errores de consola en 360/768/1440 px.

## Acceso a Vercel (para agentes)

- Token de Vercel guardado en `~/.vercel-token` (fuera del repo; NUNCA commitear el valor). Scope: limitado al proyecto.
- Uso: `Authorization: Bearer $(cat ~/.vercel-token)` contra `https://api.vercel.com`, o `VERCEL_TOKEN=$(cat ~/.vercel-token) npx vercel ...`.
- Equipo: `team_As7UIN9D1ueLromQMWcfKKbM` (slug `hack-gamer001s-projects`). Proyecto: `personal-page-cv`.
- Endpoints útiles: env vars `GET/POST/DELETE /v10/projects/personal-page-cv/env?teamId=...` (los valores `sensitive` no se pueden leer, solo reemplazar); logs de build `GET /v3/deployments/{dpl_id}/events?teamId=...` (el texto viene en el campo `text`); deployments `GET /v6/deployments?teamId=...&limit=N`.
- 2026-12-31: causa raíz de certificaciones vacías en Vercel = `GOOGLE_API_KEY` inválida (HTTP 401 en el build). Reemplazada vía API por la clave verificada de `.env.local`; `NEXT_PUBLIC_DRIVE_FOLDER_ID` también reescrita con los 3 scopes.

## Pendientes

- ~~Ejecutar el rediseño completo~~ ✅ Hecho 2026-12-26 (ver `docs/rediseno/02-informe.md`).
- ~~Arreglar traducciones (todo salía en español)~~ ✅ Hecho 2026-12-31 (bug en `i18n/request.ts`).
- Crear `opengraph-image` real para el dominio final (hoy sin imagen OG; nota menor en `docs/rediseno/02-informe.md`).
- **Vercel (certificaciones) BLOQUEADO por el usuario**: el build de Vercel devuelve `totalCerts=0`. La clave API funciona (probada directo contra Drive) y el folder ID ya tiene respaldo en código → falta agregar `GOOGLE_API_KEY=AIzaSyD8qtNy_pFixlj1l343bdlsdBZIU57dius` en Vercel → Settings → Environment Variables con scopes Production+Preview+Development, y luego Redeploy. (No hay token de Vercel en esta máquina.)
- ~~`git push` pendiente de autorización~~: el usuario autorizó push durante las pruebas (2026-12-31); último push: `1196d81`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
