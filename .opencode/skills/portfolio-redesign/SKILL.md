---
name: portfolio-redesign
description: Rediseño completo anti-slop del portafolio de Wilbert Cárdenas en ~/Projects/pagina personal (Next.js + Tailwind). Usar siempre que se pida rediseñar, mejorar o tocar la UI del portafolio; obliga a cargar frontend-design, antislop-design y las skills ECC, trabajar con subagentes y cerrar con auditoría y capturas. Evita el estilo "AI slop" y los retoques cosméticos.
---

# Rediseño completo del portafolio

Este proyecto se ve como una plantilla generada por IA. No se aceptan retoques cosméticos:
cada encargo de UI se trata como un rediseño con dirección propia, no como un parche de CSS.

## Qué hay que cargar antes de tocar nada

Carga con la herramienta `skill` (o invocando `@id`):

1. `antislop-design` — contrato duro y catálogo de tells. Es la fuente de verdad para aprobar o rechazar.
2. `frontend-design` — dirección visual y tipografía. Rechaza los defaults de página generada.
3. `frontend-design-direction` y `design-system` — dirección de diseño ECC y tokens.
4. Según haga falta: `frontend-patterns`, `react-patterns`, `react-performance`, `accessibility`, `frontend-a11y`, `motion-foundations`, `motion-patterns`, `seo`, `browser-qa`, `verification-loop`.

Si no cargas `antislop-design` antes de escribir UI, el trabajo es inválido.
Usa el catálogo real de AntiSlopUI (`~/.config/opencode/skills/antislop-design/references/slop-uiux-patterns.md`)
para contar tells; no inventes la auditoría.

## Contexto del proyecto (datos reales, no inventar)

- Ruta: `~/Projects/pagina personal` — Next.js 16 (App Router), React 19, TypeScript, Tailwind 3.4 (+ `@tailwindcss/postcss`), GSAP, lucide-react, Spline.
- Autor: **Wilbert Junior Cárdenas Alejo**, Ingeniero de Sistemas, **Cusco, Perú**. Perfil: infraestructura/DevOps (Proxmox VE, Docker, Kubernetes, Linux, TrueNAS/ZFS, Tailscale, redes), IA aplicada (YOLO, Qwen2.5-VL, LLMs locales), full stack (Next.js, React, Node, Python) y diseño/3D.
- Enlaces reales: GitHub `https://github.com/Hack-Gamer001`, LinkedIn `https://www.linkedin.com/in/wilbert-j001/`, Behance `https://www.behance.net/djmixwtffa20cb`, WhatsApp `https://wa.me/51975604394`, Discord (ver `Contact.tsx`). CV en `cv/CV_Wilbert_Cardenas_DevOps_AI_IT.pdf`.
- Estructura actual: SPA con pestañas en `app/page.tsx`; secciones en `app/sections/{Home,About,Skills,Projects,Certifications,Contact}.tsx`; estilos globales en `app/globals.css`; componentes en `components/`.
- Certificaciones: se cargan dinámicamente de Google Drive con `NEXT_PUBLIC_GOOGLE_API_KEY` y `NEXT_PUBLIC_DRIVE_FOLDER_ID` (en `.env.local`, ignorado por git). No romperlas.
- Comandos: `source ./entorno.sh` y luego `npm run type-check`, `npm run lint`, `npm run build`, `npm start`. No dejes `next start`/`next dev` en segundo plano al terminar (ocupa el puerto 3000).

## Diagnóstico de partida (ya detectado, confírmalo con el catálogo)

- Paleta azul/morado/cian con gradientes de texto y de tarjetas; morado/índigo como acento (C1/C2, H2/T2).
- Estadísticas "6+ años / 30+ proyectos / 50+ tecnologías / 15+ servicios" en Home y "4+ años" en About: contradictorias y sin fuente.
- Navbar sticky con `backdrop-blur` (glass), pills y chips por todos lados, radii y sombras uniformes, iconos Lucide en cuadros redondeados, marquesina infinita, animaciones float/fade-up decorativas, tipografía Geist por defecto.
- Copy genérico ("Soy un apasionado...", etc.). Revisa cada texto: el que no aporte información real se reescribe o se elimina.

## Proceso obligatorio (fases y subagentes)

Los subagentes ECC instalados globalmente que debes usar (pídelos por nombre con la herramienta `subagent`):
`planner`, `architect`, `code-reviewer`, `security-reviewer`, `a11y-architect`, `performance-optimizer`,
`seo-specialist`, `e2e-runner`, `tdd-guide`, `refactor-cleaner`, `build-error-resolver`, `doc-updater`,
`docs-lookup`, `typescript-reviewer`, `react-reviewer`, `react-build-resolver`, `code-simplifier`.

**Fase 0 — Auditoría (antes de cambiar código).**
Lee el código y el contenido real. Lanza en paralelo `planner` (plan de rediseño), `a11y-architect`
(problemas de accesibilidad actuales) y `seo-specialist` (metadatos/SEO actuales). Escribe
`docs/rediseno/00-auditoria.md` con tells P0/HIGH/MEDIUM reales y evidencia (archivo:línea).

**Fase 1 — Dirección de arte (decidir antes de programar).**
Escribe `docs/rediseno/01-diseno.md` con:
- Concepto visual propio anclado al oficio real de Wilbert (infraestructura, sistemas, IA, 3D). Nada de "dark SaaS con acentos neón".
- Paleta de 4–6 hex con nombre y contraste calculado (cuerpo ≥ 4.5:1, UI/texto grande ≥ 3:1). Sin morado/índigo/violeta salvo prueba de marca; aquí no la hay, así que fuera.
- Tipografía: familia display con carácter (no Inter/Geist/Roboto por defecto) + cuerpo; escala, pesos y tracking. Usa `next/font`.
- Layout: wireframes ASCII de cada sección (desktop y mobile), rejilla, alineación, ritmo y espaciado.
- Principios y una lista explícita de "esto NO se hace".
- Alternativa descartada y por qué.
Revisa el plan contra `antislop-design` y `frontend-design`: si se parece al default genérico, cámbialo.
Guarda el plan y **sigue sin esperar confirmación** salvo ambigüedad bloqueante.

**Fase 2 — Implementación completa.**
Rediseña de verdad: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, las seis secciones y los componentes.
Puedes cambiar la arquitectura de navegación (pestañas SPA → rutas/anclas) si mejora UX/SEO, sin perder contenido ni enlaces.
Debes:
- Sustituir la paleta y las fuentes por las del plan; eliminar gradientes decorativos, glass, sombras glow y animaciones porque sí.
- Romper la simetría de tarjetas: jerarquía real, layouts variados, listas/tablas donde toque, un solo momento de movimiento intencional.
- Reescribir el copy a lenguaje directo y específico; sin frases de relleno ni superlativos.
- Resolver las métricas contradictorias: justifícalas con datos reales o elimínalas. No inventes clientes, testimonios, logos ni cifras.
- Mantener funcionalidad: enlaces reales, descarga de CV, proyectos y enlaces a GitHub, certificaciones desde Drive, formulario/contacto y WhatsApp.
- Accesibilidad: HTML semántico, un `h1` por vista, skip link, foco visible, navegación por teclado, `aria-*` correctos, `prefers-reduced-motion`, contraste verificado.
- Rendimiento: fuentes optimizadas, imágenes con `next/image` o SVG, sin JS innecesario; revisa `react-performance` si aplica.
- Responsive real a 360, 768, 1024 y 1440 px; cero scroll horizontal.

**Fase 3 — Verificación independiente (no te autovalides solo).**
- `source ./entorno.sh && npm run type-check && npm run lint && npm run build`.
- Levanta `npm start` un momento (si 3000 está ocupado por un proceso ajeno, usa `PORT=3001`; no mates procesos que no hayas iniciado tú), abre la app con `browse` (o Playwright) y saca capturas de las 6 vistas en 3 anchos; guarda en `docs/rediseno/capturas/`.
- Ejecuta la auditoría AntiSlopUI completa (PASS/FAIL/N-A/UNVERIFIED con evidencia) y escribe `docs/rediseno/03-auditoria-final.md`.
- Lanza subagentes en paralelo: `code-reviewer`, `typescript-reviewer`, `react-reviewer`, `a11y-architect`, `performance-optimizer`, `seo-specialist` y `e2e-runner`/`browser-qa`. Corrige TODO lo que reporten y vuelve a pasar la auditoría.
- Revisa consola sin errores, sin 404 (salvo red caída), sin hydration mismatch. Mata el servidor al terminar.

**Fase 4 — Entrega.**
Escribe `docs/rediseno/02-informe.md` con: antes/después, tokens finales, capturas, evidencias de auditoría,
resultado de cada subagente, comandos ejecutados y pendientes. No hagas push; commit solo si el usuario lo pide.

## Criterios de aceptación (no negociables)

- **0 P0 y 0 HIGH** en la auditoría AntiSlopUI (los MEDIUM/LOW quedan documentados). Un P0 sin resolver bloquea la entrega.
- Cero gradientes de texto, cero acento morado/índigo/violeta, cero glass navbar, cero `hover:scale-*`, cero pills decorativas, cero emojis como iconos, cero grid idéntico de 3 tarjetas, sin cards repetidas con icono en cuadro.
- Tipografía display con carácter + cuerpo legible; sin Geist/Inter como pareja por defecto.
- Sin métricas ni prueba social inventada. Todo dato viene del repo o del CV.
- Contraste y teclado verificados; `prefers-reduced-motion` respetado.
- Build, type-check y lint verdes. Certificaciones de Drive funcionando (10 categorías / 74 certificados con `.env.local`).
- Capturas reales antes de decir "terminado". No se declara terminado nada sin evidencia.

## Anti-patrones de proceso

- No hagas "mejoras" envolviendo el diseño actual con más Tailwind; si el diagnóstico es slop, rediseña estructura y sistema visual.
- No añadas una skill nueva ni otro framework sin necesidad; no cambies el modelo ni la configuración de proveedores.
- No borres el CV, `.env.local`, `entorno.sh` ni el historial de git.
- No presentes una auditoría con todo PASS sin evidencias; `UNVERIFIED` en P0 es un bloqueo.
- Si el resultado sigue pareciendo una plantilla, vuelve a Fase 1 y cambia la dirección visual.
