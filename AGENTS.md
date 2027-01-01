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
- 2026-12-31 21:55: **CV multilingüe implementado**. PDFs con nombre estandarizado `CV_Wilbert_Cardenas_DevOps_AI_IT_XX.pdf` (XX = ES/EN/PT/DE/IT/RU/ZH/JA). `CV_FILES` mapeado en `app/lib/content.ts`. Botón de descarga en `Contact.tsx` usa `useLocale()` para servir el CV del idioma actual. Workflow GitHub Actions actualizado para compilar PDFs desde los archivos `main_*.tex` existentes.
- 2026-12-31 23:00: **CV descargable multilingüe funcionando en Vercel**. Los 8 PDFs (es/en/pt/de/it/ru/zh/ja) están en `public/cv/` y se sirven correctamente con `content-type: application/pdf`. Contact.tsx usa `CV_FILES[locale]` directamente, eliminando el endpoint API innecesario. Workflow de GitHub Actions actualizado para `mv` en lugar de `cp` al compilar el PDF en español, evitando archivos duplicados. Middleware excluye PDFs de la redirección de next-intl.
- 2026-12-31 23:10: **Menú móvil y descarga CV por idioma**. Agregado contenedor `id="menu-movil"` al Portfolio.tsx siguiendo el patrón recomendado de Next.js. Hero.tsx actualizado para usar `useLocale()` y `CV_FILES` para descargar el CV según el idioma actual. LanguageSelector funciona correctamente en todos los idiomas.

## Pendientes

- ~~Ejecutar el rediseño completo~~ ✅ Hecho 2026-12-26 (ver `docs/rediseno/02-informe.md`).
- ~~Arreglar traducciones (todo salía en español)~~ ✅ Hecho 2026-12-31 (bug en `i18n/request.ts`).
- - ~~Crear `opengraph-image` real para el dominio final~~ N/A (no crítico, nota en docs)
- ~~CV multilingüe con descarga por idioma~~ ✅ Hecho 2026-12-31 + 2026-12-31 23:00 (CV_FILES, Contact.tsx)
- ~~GitHub Actions compila CV desde archivos .tex~~ ✅ Hecho 2026-12-31 (workflow actualizado)
- ~~PDFs sirviendo en Vercel con correcto content-type~~ ✅ Hecho 2026-12-31 23:05 (HTTP 200, application/pdf)
- ~~Middleware excluyendo PDFs de next-intl~~ ✅ Hecho 2026-12-31 22:28
- ~~Menú móvil funcionando~~ ✅ Hecho 2026-12-31 23:10 (id="menu-movil" agregado)
- ~~Descarga CV desde Hero por idioma~~ ✅ Hecho 2026-12-31 23:10 (useLocale + CV_FILES)
- ~~Selector de idioma funcionando~~ ✅ Hecho 2027-01-01 (window.location.href para recarga completa)
- 2026-12-31 23:XX: **Fix menú móvil trabas y LanguageSelector**. El menú móvil tenía overlay fijo (`fixed inset-0`) que bloqueaba clics y el LanguageSelector usaba variables CSS no definidas. Arreglos: (1) overlay como elemento separado con click handler directo, (2) menú móvil como `fixed` con `top-16` (debajo del header), (3) LanguageSelector convertido a clases Tailwind sin variables CSS. Deploy verificado en Vercel.
- 2026-12-31 23:XX:XX: **Fix z-index menú móvil y LanguageSelector en móvil**. El overlay tenía `z-50` y el menú móvil también `z-50`, causando conflictos. El dropdown del LanguageSelector necesitaba interacciones sin bloqueo. Arreglos: (1) overlay bajado a `z-40`, (2) menú móvil mantiene `z-50`, (3) LanguageSelector tiene `z-[100]` en botón, (4) se agregó `stopPropagation()` en handlers para evitar cierres accidentales. Deploy verificado en Vercel.
- 2027-01-01: **Fix LanguageSelector navegación completa**. `router.push` no recarga la página completa, así que `NextIntlClientProvider` seguía con el locale anterior. Fix: usar `window.location.href` para navegación completa al cambiar idioma. Ahora el cambio de idioma funciona correctamente (PC y móvil) y el CV se descarga en el idioma seleccionado.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
