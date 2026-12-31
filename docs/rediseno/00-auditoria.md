# Fase 0 — Auditoría previa del portafolio (estado actual)

Fecha: 2026-12-26 · Auditado sobre commit `cf54f14` · Catálogo: AntiSlopUI 3.0 (`~/.config/opencode/skills/antislop-design/references/slop-uiux-patterns.md`)

Alcance: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/sections/*.tsx`, `components/*`, `tailwind.config.js`, `next.config.*`, `cv/`.

---

## 1. Tells P0 (bloquean entrega si persisten)

### C1 — Acento morado/índigo/violeta sin activo de marca
No existe logo, brand kit ni PDF de marca con morado: es violación, no excepción.

| Evidencia | Detalle |
|---|---|
| `app/globals.css:13` | `--brand-accent: #8b5cf6` (violeta) como token de marca |
| `app/globals.css:97` | `::selection` con `rgba(139, 92, 246, 0.35)` (violeta) |
| `app/globals.css:103` | foco visible con `outline: 2px solid var(--brand-accent)` (violeta) |
| `tailwind.config.js:24-35` | escala `accent` completa en violeta (`#8b5cf6`, `#7c3aed`, …) |
| `app/sections/Home.tsx:33,37,40` | tags YOLO/Qwen2.5-VL/LM Studio con gradientes violeta |
| `app/sections/Home.tsx:65` | área "IA Aplicada" con gradiente `#8b5cf6 → #a78bfa` |
| `app/sections/Home.tsx:156-157` | avatar con halo `from-blue-500/40 to-purple-500/40` y anillo azul |
| `app/sections/About.tsx:42,123,147` | tarjetas de áreas/trayectoria `from-purple-500 to-violet-400` |
| `app/sections/Skills.tsx:46-49,85` | grupo IA y SO "EndeavourOS" en violeta/púrpura |
| `app/sections/Projects.tsx:42,54` | proyectos IA con gradientes `from-purple-500 to-violet-400` |
| `app/sections/Projects.tsx:397,450,471,484` | carrusel Behance en índigo (`#818cf8`, `bg-indigo-600/20`) |
| `app/sections/Certifications.tsx:40,45` | gradientes `from-purple-500 to-violet-400` y `from-violet-500 to-indigo-400` |
| `app/sections/Contact.tsx:42` | Behance con `from-indigo-600 to-indigo-500` |
| `app/sections/Contact.tsx:60` | Discord con `from-violet-600 to-violet-500` |
| `app/page.tsx:79,124,224` | logo "WC" con `bg-gradient-to-br from-blue-500 to-purple-600` (header, drawer, footer) |

### H2/T2 — Titular con gradiente de texto (bg-clip-text)
| Evidencia | Detalle |
|---|---|
| `app/sections/Home.tsx:274-275` | stats con `bg-clip-text text-transparent` + `backgroundImage` gradiente |
| `app/sections/About.tsx:295` | mismas stats con `bg-gradient-to-r … bg-clip-text text-transparent` |
| `app/sections/Skills.tsx:218` | botón "+N más" con `bg-clip-text text-transparent` |

### C2 — Gradientes azul/cian y azul/morado como sistema decorativo
| Evidencia | Detalle |
|---|---|
| `app/sections/Home.tsx:16-19` | 4 gradientes distintos (azul→cian, violeta→púrpura, ámbar, esmeralda) repetidos como sistema |
| `app/sections/Home.tsx:28-43` | 16 tags, cada uno con su propio gradiente decorativo |
| `app/sections/Home.tsx:58-89` | 5 áreas con gradiente propio cada una |
| `app/sections/Skills.tsx:10,19,28,37,46,55,64,73` | 8 grupos, 8 gradientes distintos |
| `app/sections/Certifications.tsx:37-46` | 8 configuraciones de gradiente rotativas |

### Código P0-4 — Fetch de datos en cascada cliente (effect), no idiomático del stack
| Evidencia | Detalle |
|---|---|
| `app/sections/Projects.tsx:278-287` | GitHub API fetcheado en `useEffect` cliente |
| `app/sections/Certifications.tsx:171-228` | Google Drive API fetcheada en `useEffect` con bucle secuencial `await` por carpeta (N+1 en cliente) |

### Código P0-3 — Overlay sin patrón diálog
| Evidencia | Detalle |
|---|---|
| `app/page.tsx:113-213` | drawer lateral con `backdrop-blur-sm`, sin `role="dialog"`, sin `aria-modal`, sin focus trap, sin cierre con Escape (solo click en backdrop y botón X) |

### MO10 — Animaciones JS/inline sin compuerta de reduced-motion
`app/globals.css:113-120` mata animaciones CSS, pero NO cubre:
| Evidencia | Detalle |
|---|---|
| `components/SplitText.tsx:74-92` | timeline GSAP con stagger por carácter, sin consulta de `prefers-reduced-motion` |
| `app/sections/Projects.tsx:189-193` | `transform: scale()` inline por hover JS, sin compuerta |
| `app/sections/Skills.tsx:171,181-182` | `scale(1.01)` y `scale(1.15) rotate(-8deg)` vía `onMouseEnter` inline |
| `app/sections/Projects.tsx:367-373` | autoplay de carrusel con `setInterval` 5 s, no se detiene con reduced-motion |
| `app/sections/Certifications.tsx:68-72` | autoplay idéntico por categoría |

### C7 — Contraste (verificar en rediseño; hallazgos actuales)
| Evidencia | Detalle |
|---|---|
| `app/sections/*.tsx` (múltiples) | `text-gray-500` (#6b7280) sobre `bg-gray-950`/`gray-900` en textos de 10–12 px: ≈4.6:1 justo en el límite o por debajo para texto pequeño; `text-gray-600` (Projects.tsx:251,327) fails 4.5:1 |
| `app/sections/Home.tsx:244` | `text-slate-500`/`text-[10px]` para "explorar": texto pequeño de bajo contraste |

---

## 2. Tells HIGH

### T1 — Geist/Inter como pareja por defecto
- `app/layout.tsx:5-6`: `Geist` + `Geist_Mono` de `next/font/google` (display Y cuerpo = Geist).
- `tailwind.config.js:51-52`: `fontFamily.sans` apunta a `--font-geist-sans`.

### K1 — Grid idéntico de 3 tarjetas repetido (icono en cuadro + título + texto)
- `app/sections/Skills.tsx:256-260`: `xl:grid-cols-3` de 8 `SkillCard` idénticas (ícono en cuadro redondeado + título + chips).
- `app/sections/Projects.tsx:520-546`: 3 columnas con paneles idénticos.
- `app/sections/Contact.tsx:244-259`: `lg:grid-cols-3` de 6 tarjetas de servicio idénticas.
- `app/sections/Certifications.tsx:284-320`: `xl:grid-cols-3` de tarjetas idénticas.
- `app/sections/About.tsx:357-386`: trayectoria en grid de 3 tarjetas idénticas.

### K3 — Hover con escala
- `app/sections/Home.tsx:199` `hover:scale-[1.02]`
- `app/sections/About.tsx:202` `hover:scale-[1.01]`, `:361` `hover:scale-[1.02]`
- `app/sections/Skills.tsx:171` `scale(1.01)` inline, `:278` `hover:scale-105`
- `app/sections/Projects.tsx:190` `scale(1.03)/scale(0.97)` JS, `:322` `hover:scale-[1.01]`
- `app/sections/Contact.tsx:220` `hover:scale-105`, `:248` `hover:scale-[1.02]`

### N1 — Navbar glass sticky
- `app/page.tsx:73`: `sticky top-0 … bg-gray-950/80 backdrop-blur-md`.
- `app/page.tsx:239`: nav inferior móvil `bg-gray-950/95 backdrop-blur-md`.
- `app/globals.css:151-168`: clase `.glass-card` con `backdrop-filter: blur(16px)` (usada en Home.tsx:199,269).

### I1 — Emojis/textos como iconos funcionales
- `app/sections/Contact.tsx:50`: emoji `"WA"` como icono de WhatsApp.
- `app/sections/Contact.tsx:59`: `"#"` como icono de Discord.

### B3 — Pills decorativas por todos lados
- `app/sections/Home.tsx:149-152` (badge "Open to work" pill), `:253-261` (16 tags pill en marquesina).
- `app/sections/About.tsx:231`, `app/sections/Skills.tsx:206`: chips pill en cada tarjeta.

### Icono-en-cuadro repetido (K1 variante)
- `app/sections/About.tsx:210,366`, `Skills.tsx:179`, `Projects.tsx:210`, `Contact.tsx:250`, `Certifications.tsx:294`, `page.tsx:79,124,224`.

### Integridad de contenido — métricas contradictorias y sin fuente
| Evidencia | Detalle |
|---|---|
| `app/sections/Home.tsx:16` vs `app/sections/About.tsx:16` | "6+ años de experiencia" vs "4+ Años experiencia" — contradictorias |
| `Home.tsx:17-19`, `About.tsx:17-19` | "30+ proyectos", "50+ tecnologías", "15+ servicios" sin ninguna fuente en el repo ni en el CV (`cv/CV_Wilbert_Cardenas_DevOps_AI_IT.tex` no contiene esas cifras) |

---

## 3. Tells MEDIUM / LOW (se documentan, no bloquean)

- **Marquesina infinita**: `app/sections/Home.tsx:251-263` (tags con `animation: marquee 28s linear infinite`).
- **Sombras glow**: `app/globals.css:30-31` (`--shadow-glow`), `tailwind.config.js:76-78` (`shadow-glow`, `shadow-glow-accent`), usadas en About/Skills/Projects/Contact/Certifications.
- **Animaciones float decorativas**: `app/sections/Home.tsx:92-107,135-142` (3 blobs flotantes con `float1/2/3`).
- **Barra de scroll con gradiente**: `app/globals.css:132-140` (`linear-gradient` en thumb).
- **SEO — OG image falsa**: `app/layout.tsx:49-53` declara `favicon.ico` como imagen OG 512×512 (no es una imagen social real; no hay `opengraph-image`).
- **SEO — SPA de pestañas sin URLs propias**: `app/page.tsx:53-67` cambia de sección con `useState`; sin anchors/rutas, sin contenido crawlable por sección, un solo `h1` dynamic. Sin `sitemap.ts` ni `robots.ts`.
- **Dead code**: `components/SplineViewer.tsx`, `components/SplineTarjeta1.tsx`, `components/types.ts` (solo props de Spline) sin importar; `gsap` + `@splinetool/*` instalados (`package.json`) y usados solo por `SplitText` en el hero.
- **Color roto**: `tailwind.config.js:17` `primary.400: "#4ecbca"` (teal fuera de escala, corrigió de `#4ecca`); `tailwind.config.js:43-44` `slate.600` y `slate.700` con el mismo valor `#374151` (duplicado).
- **Copy genérico**: `app/sections/Home.tsx:151` "Open to work" (aceptable, es real), pero descripciones tipo `Home.tsx:190-192` son correctas; el copy de servicios en `Contact.tsx:79-134` mezcla ofertas reales con formato de tarjeta genérico.
- **iframes sin título**: `app/sections/Projects.tsx:421-432` y `Certifications.tsx:95-102` (iframes Behance/Drive sin `title`).
- **Autoplay sin pausa accesible evidente**: pausas por hover de ratón (`Projects.tsx:418-419`, `Certifications.tsx:92-93`) — no funciona en teclado/táctil; botón de pausa existe pero el autoplay arranca solo (WCAG 2.2.1 en duda → HIGH en a11y, MEDIUM aquí como patrón de página).

---

## 4. Checks N-A (no existen en la página actual)

- Formularios (no hay inputs de usuario) → N-A para "form labels" y "validation states".
- `dangerouslySetInnerHTML` / inyección: `SplitText.tsx:64-68` usa `innerHTML` pero con contenido propio (texto del componente), no de usuario → riesgo bajo, se elimina con el rediseño.
- Secretos en cliente: la API key de Drive es `NEXT_PUBLIC_` (`Certifications.tsx:6`) — por diseño de Google Drive API con key de navegador; se documenta, no es P0 de este catálogo (no es secreto de servidor), pero al mover el fetch a server component deja de exponerse.

---

## 5. Resumen ejecutivo

| Severidad | Cantidad | Estado |
|---|---|---|
| P0 | 7 familias (C1, H2/T2, C2, fetch-cliente, overlay, MO10-JS, C7-límite) | **FAIL — rediseño obligatorio** |
| HIGH | 7 familias (T1, K1, K3, N1, I1, B3, métricas) | **FAIL** |
| MEDIUM/LOW | 12 items | Documentados |

Conclusión: el sitio confirma el diagnóstico del brief — plantilla dark-SaaS generada por IA. Se ejecuta rediseño completo (Fase 1: dirección de arte; Fase 2: implementación; Fase 3: verificación).