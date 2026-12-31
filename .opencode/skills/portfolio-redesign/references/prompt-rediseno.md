# Prompt: rediseño completo del portafolio (copiar y pegar en OpenCode)

> Ejecutar OpenCode con el directorio del proyecto (`~/Projects/pagina personal`). Si la sesión actual está en otra carpeta, abre una nueva ahí.

```text
Quiero un REDISEÑO COMPLETO y profesional de mi portafolio en ~/Projects/pagina personal.
El sitio actual se ve como una plantilla generada por IA. NO quiero retoques cosméticos ni más
gradientes encima de lo que ya hay: quiero una dirección visual propia y una implementación nueva
que se vea hecha por un diseñador humano para Wilbert Cárdenas.

OBLIGATORIO antes de escribir una línea de código:
1. Carga las skills @portfolio-redesign, @antislop-design y @frontend-design.
   Después carga @frontend-design-direction, @design-system, @accessibility, @frontend-a11y,
   @react-patterns, @react-performance, @seo y @browser-qa según las necesites.
   Sin @antislop-design cargada y aplicada, el trabajo no vale.
2. Lee todo el proyecto real: app/, components/, cv/, README.md y el contenido de cada sección.
   No inventes absolutamente nada (ni cifras, ni clientes, ni testimonios, ni logos, ni enlaces).
   Detecta y elimina las métricas contradictorias (6+ vs 4+ años, 30+/50+/15+ sin fuente).
3. Trabaja con los subagentes ECC instalados: planner y architect para el plan;
   a11y-architect, seo-specialist y performance-optimizer para auditar; code-reviewer,
   typescript-reviewer, react-reviewer, react-build-resolver, e2e-runner y refactor-cleaner
   para implementar y revisar. Pídeles trabajo de verdad y corrige todo lo que reporten.

PROCESO (síguelo entero, sin parar a pedir permiso salvo bloqueo real):
FASE 0 — Auditoría: escribe docs/rediseno/00-auditoria.md usando el catálogo real de AntiSlopUI
  (PASS/FAIL/N-A/UNVERIFIED con evidencia archivo:línea). Incluye captura del estado actual.
FASE 1 — Dirección de arte: escribe docs/rediseno/01-diseno.md con:
  - Concepto visual anclado al oficio de Wilbert (infraestructura/sistemas/IA/3D), no "dark SaaS".
  - Paleta de 4–6 hex con contraste calculado (>=4.5:1 cuerpo, >=3:1 UI). SIN morado/índigo/violeta.
  - Tipografía display con carácter + cuerpo (NO Inter/Geist de display); escala y tracking.
  - Wireframes ASCII de todas las secciones en desktop y mobile.
  - Principios, "esto NO se hace" y alternativa descartada.
  Critícalo contra @frontend-design y @antislop-design y corrige lo que sea genérico.
  NO te detengas: guarda el plan y ejecútalo.
FASE 2 — Implementación completa: rediseña app/layout.tsx, app/page.tsx, app/globals.css,
  las 6 secciones y los componentes. Cambia la paleta, las fuentes, la estructura y el copy.
  Rompe la simetría de tarjetas, elimina gradientes decorativos, glass, glow, marquesina,
  iconos en cuadros repetidos, pills, emojis y animaciones porque sí.
  Usa un solo momento de movimiento intencional y respeta prefers-reduced-motion.
  Mantén: enlaces reales, CV descargable, proyectos/GitHub, Certificaciones desde Google Drive
  (.env.local: 10 categorías / 74 certificados), contacto/WhatsApp. Español directo y específico.
  Responsive real a 360, 768, 1024 y 1440 sin scroll horizontal. Semántica + teclado + foco + contraste.
FASE 3 — Verificación con evidencia:
  source ./entorno.sh && npm run type-check && npm run lint && npm run build
  Levanta la app un momento (si el puerto 3000 ya está ocupado por un proceso ajeno, usa
  PORT=3001 y no mates nada que no hayas iniciado tú), ábrela con browse/Playwright y saca
  capturas de las 6 vistas en 3 anchos en docs/rediseno/capturas/. Pasa la auditoría AntiSlopUI completa y escribe
  docs/rediseno/03-auditoria-final.md. Lanza en paralelo a code-reviewer, typescript-reviewer,
  react-reviewer, a11y-architect, performance-optimizer, seo-specialist y e2e-runner.
  Corrige TODOS los hallazgos y repite build + capturas + auditoría hasta que:
  - 0 P0 y 0 HIGH en AntiSlopUI (MEDIUM/LOW documentados),
  - build, type-check y lint verdes, consola sin errores, sin 404,
  - Certificaciones cargando desde Drive.
  Al terminar, mata el servidor y deja el puerto 3000 libre.
FASE 4 — Entrega: escribe docs/rediseno/02-informe.md con antes/después, tokens, capturas,
  evidencias de auditoría, hallazgos de cada subagente y pendientes. No hagas git push.

PROHIBIDO: acento morado/índigo/violeta, gradientes de texto, navbar glass sticky,
hover:scale-*, pills decorativas, emojis como iconos, grid idéntico de 3 tarjetas,
sombras glow, Inter/Geist como display, copy de relleno, pruebas sociales inventadas.
NO declares nada "terminado" sin capturas y auditoría que lo demuestren.
```
