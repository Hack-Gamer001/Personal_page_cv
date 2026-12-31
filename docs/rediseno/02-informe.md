# Informe final del rediseño — portafolio de Wilbert Cárdenas

Fecha: 2026-12-26 · Fases completas: 0 (auditoría) → 1 (dirección de arte) → 2 (implementación) → 3 (verificación).
Resultado: **0 P0 / 0 HIGH en auditoría AntiSlopUI** · type-check, lint y build verdes · 22 capturas reales.

## 1. Antes y después

| Aspecto | Antes (commit `cf54f14`) | Después |
|---|---|---|
| Estética | Plantilla dark-SaaS generada por IA: tema oscuro, gradientes multicolor por tarjeta, glow | Tema oscuro profesional "ficha técnica de un sistema": paper/ink/slate, cero gradientes decorativos |
| Tipografía | Geist + Geist Mono (default de Vercel) | Bricolage Grotesque (display) + Inter (cuerpo) |
| Acento | `#8b5cf6` violeta sin marca real | `#334155` slate funcional (brand) |
| Navegación | SPA de pestañas con `useState` (sin URLs, sin contenido indexable) | Single-page con 6 anclas reales, todo en el HTML del servidor |
| Datos | GitHub/Drive fetcheados en `useEffect` cliente con carruseles autoplay | Fetch server-side con `revalidate: 3600/86400`, tabla y acordeones estáticos |
| Métricas | "30+ proyectos, 50+ tecnologías" sin fuente; 6+ vs 4+ años contradictorio | 4 métricas del CV con campo `source` (7 VMs, 27,000+ imágenes, 40%, 10+ sistemas) |
| JS de cliente | GSAP, Spline, drawers, carruseles, hover-scale | 1 componente cliente: menú móvil accesible |
| Dependencias | gsap, @splinetool/react-spline, @splinetool/runtime, @tailwindcss/postcss | Eliminadas (22 paquetes); solo Next, React y Tailwind |
| SEO | Sin sitemap ni robots, OG con favicon falso | `sitemap.ts`, `robots.txt`, JSON-LD Person, metadatos es_PE |

## 2. Sistema de diseño (tokens)

Definidos en `tailwind.config.js` y `app/globals.css`:

| Token | Hex | Uso |
|---|---|---|
| `paper` | `#F8FAFC` | Fondo general |
| `surface` | `#FFFFFF` | Paneles/tablas |
| `ink` | `#0F172A` | Texto principal, hovers |
| `muted` | `#475569` | Texto secundario (7.4:1 sobre paper) |
| `brand` | `#334155` | Acento funcional, selección, foco |
| `accent` | `#22D3EE` | Cian para hover/active |
| `gold` | `#F59E0B` | Ámbar para estado de actividad |
| `status` | `#34D399` | Verde esmeralda |
| `line` | `#E2E8F0` | Bordes y divisores |

Tipografía: `font-display` = Bricolage Grotesque 500/700 · `font-sans` = Inter 400/600 · `font-mono` = stack del sistema.
Movimiento: animaciones CSS (`.ficha-row`, `.tab-enter`) + regla global `prefers-reduced-motion`.

## 3. Estructura final

```
app/
  layout.tsx        fuentes, SEO, JSON-LD Person, skip-link
  page.tsx          server component: Nav + 6 secciones + footer
  globals.css       tokens CSS, foco 2 capas, reduced-motion, print
  sitemap.ts · robots.txt
  lib/
    content.ts      fuente única de datos (perfil, métricas, proyectos…)
    github.ts       fetch server-side revalidate 3600, fallback estático
    drive.ts        fetch server-side revalidate 86400, fallback estático
  sections/
    Hero.tsx        identidad + panel "FICHA · REGISTRO PERSONAL"
    About.tsx       prosa + formación + métricas + experiencia ruled
    Skills.tsx      <dl> por grupos + SO con enlaces oficiales
    Projects.tsx    destacado + lista ruled + tabla GitHub + galerías Behance
    Certifications.tsx  acordeones <details> nativos desde Drive
    Contact.tsx     <dl> ruled de canales reales
components/Portfolio.tsx  único cliente: menú móvil con Escape y focus return
```

Las 6 anclas: `#inicio`, `#perfil`, `#habilidades`, `#proyectos`, `#certificaciones`, `#contacto`.

## 4. Evidencia visual

22 capturas en `docs/rediseno/capturas-v2/` (full-page y por sección a 360/768/1440 px), generadas con Playwright + Chromium headless contra `npm start` local:

- `full-360.png` · `full-768.png` · `full-1440.png` (página completa)
- `{inicio,perfil,habilidades,proyectos,certificaciones,contacto}-{360,768,1440}.png`
- `hero-1440.png` (captura inicial del viewport)

## 5. Verificación

| Check | Resultado |
|---|---|
| `npm run type-check` | 0 errores |
| `npm run lint` | 0 errores |
| `npm run build` | ✓ Next.js 16.2.9 Turbopack, `/` estática con Revalidate 1h |
| Errores de consola/página | 0 en los 3 anchos |
| h1 / scroll horizontal / img sin alt / botones sin nombre | 1 / ninguno / 0 / 0 en los 3 anchos |
| SSR | `<html lang="es">`, 6 anclas, JSON-LD, GitHub tabla, "74 certificados en 10 categorías", 147 enlaces Drive |
| Auditoría AntiSlopUI | PASS — ver `03-auditoria-final.md` |

## 6. Decisiones técnicas

1. **Single-page con anclas** en vez de SPA de pestañas: contenido indexable, URLs compartibles por sección, navegación de teclado/AT de origen.
2. **Server components por defecto**: GitHub y Drive fetchados en el servidor con revalidate; el build no depende de la red y no hay skeletons ni JS de carga en cliente.
3. **`<details>` nativo** para certificaciones: cero JS, teclado y lectores de pantalla de origen.
4. **Fallback estático** en Drive/GitHub: si la API falla, la sección muestra el enlace directo (nunca un error en cliente).
5. **`GOOGLE_API_KEY` server-only** con fallback temporal a `NEXT_PUBLIC_GOOGLE_API_KEY` documentado en `.env.example` para no romper Vercel durante la transición.
6. **Métricas con fuente declarada** (`content.ts` → campo `source` apunta al CV `.tex`); todo lo no verificable se eliminó.

## 7. Pendientes y notas

- **OG image**: crear una `opengraph-image` real (captura propia del sitio o tarjeta tipográfica) cuando se despliegue en el dominio final. Nota menor, no bloquea.
- **Vercel**: configurar `GOOGLE_API_KEY` (server-only) y eliminar `NEXT_PUBLIC_GOOGLE_API_KEY` del panel de Vercel.
- **`NEXT_PUBLIC_DRIVE_FOLDER_ID`** sigue siendo pública por diseño (id de carpeta, no secreto); valor en `.env.local`.
- Sin `git push` realizado (pendiente de autorización explícita del usuario).
