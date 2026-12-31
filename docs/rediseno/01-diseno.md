# Fase 1 — Dirección de arte: "Ficha técnica de un sistema"

Fecha: 2026-12-26 · Entrada: `00-auditoria.md` + informes de subagentes (planner, a11y-architect, seo-specialist).

---

## 1. Concepto visual

Wilbert construye infraestructura: servidores, redes, VMs, pipelines. Su material de trabajo
es la documentación técnica — fichas de servicio, registros de sistema, directorios de red.
El portafolio debe leerse como **la ficha técnica de una persona**: preciso, ruled, sin
marketing. No es "dark SaaS con acentos neón" (el default actual) ni una plantilla editorial
crema-serifa (el otro default de IA). Es un **registro de ingeniería en papel claro**:

- Tema **claro** (decisión explícita: el usuario no aportó paleta oscura; AntiSlop exige
  ship-light y declararlo).
- Estructura de **documento técnico**: secciones con regla superior y título, jerarquía
  tipográfica estricta, listas y tablas antes que tarjetas.
- El hero es una **ficha de identidad**: nombre en display grande + panel de datos clave
  (ubicación, formación, enfoque, estado) con el formato de una etiqueta de rack /
  placa de servidor. Ese panel es el momento memorable; todo lo demás queda disciplinado.
- El verde aparece **solo** en el estado "disponible" (semántico, no decorativo).
- Tipografía con carácter grotesco (Bricolage Grotesque), no Inter/Geist como display.

Anclaje al oficio: los datos del hero y de proyectos son los reales del oficio de Wilbert
(7 VMs en Proxmox VE, 27,000+ imágenes clasificadas, 40% de reducción de carga manual).
Nadie más podría intercambiar su logo sin que se note: la marca es su registro técnico.

## 2. Paleta (6 hex, contraste calculado)

Dominio del producto: infraestructura/enterprise → fila "Enterprise, legal, infrastructure,
docs" de la tabla AntiSlop → acento **slate `#334155`**. Sin morado/índigo/violeta (no hay
activo de marca que lo justifique).

| Token | Hex | Uso | Contraste (fondo) |
|---|---|---|---|
| `--paper` | `#F8FAFC` | Fondo de página | — |
| `--surface` | `#FFFFFF` | Paneles/tarículas | — |
| `--ink` | `#0F172A` | Títulos y texto principal | 17.1:1 sobre paper (par verificado AntiSlop) |
| `--muted` | `#475569` | Texto secundario | 7.2:1 sobre paper (par verificado AntiSlop) |
| `--brand` | `#334155` | Enlaces, botones, estados activos, reglas fuertes | 9.9:1 sobre paper · blanco sobre brand = 10.3:1 |
| `--status` | `#15803D` | Solo "Disponible" (punto + texto) | 4.8:1 sobre paper (texto pequeño ≥4.5:1) |
| `--line` | `#E2E8F0` | Bordes y reglas (no texto) | decorativo |

Hover de enlaces/botones: `--ink` (`#0F172A`) o fondo `#F1F5F9`; feedback por color/borde
(100–150 ms), nunca por escala.

## 3. Tipografía

| Rol | Familia | Pesos | Origen |
|---|---|---|---|
| Display (h1–h3, wordmark) | **Bricolage Grotesque** | 500, 700 | `next/font/google` |
| Cuerpo y UI | **Inter** | 400, 600 | `next/font/google` |

- Dos familias, pesos acotados (cumple "≤3 weights" por familia en uso real).
- Justificación de la categoría: el producto es un portafolio de ingeniería de software →
  fila "Software, developer tool, data product" → Bricolage Grotesque. Se descarta Fraunces
  (ver §7).
- Escala modular 1.25 sobre base 16 px: 16 · 20 · 25 · 31 · 39 · 49 · 61.
  h1 hero: `clamp(2.5rem, 5.5vw, 3.875rem)`, tracking `-0.02em`, line-height 1.05.
- Cuerpo: 1rem/1.65; texto secundario 0.875rem; nada de ALL-CAPS tracking como eyebrow.
- Mono (`ui-monospace` del sistema, sin fuente extra) **solo** para valores técnicos reales
  (versiones, protocolos, comandos) — nunca como etiqueta decorativa.

## 4. Layout y wireframes

Single-page con anclas (`#inicio #perfil #habilidades #proyectos #certificaciones #contacto`),
header sólido sticky (no glass) con borde inferior, skip-link, un `h1` en el hero, `h2` por
sección. Contenedores variables: prosa `max-w-3xl`, listas `max-w-5xl`, paneles `max-w-6xl`
— no todas las secciones comparten el mismo contenedor.

### Hero (desktop ≥1024) — asimétrico 7/5

```
┌──────────────────────────────────────────────────────────────┐
│ WC  Wilbert Cárdenas        Perfil Habilidades …  [Descargar CV] │  ← header sólido
├──────────────────────────────────────────────────────────────┤
│  Ingeniero de Sistemas · Cusco, Perú                            │
│  WILBERT JUNIOR                                                  │
│  CÁRDENAS ALEJO            ┌────────────────────────────┐       │
│  (display 61px, 2 líneas)  │ FICHA  ·  REGISTRO PERSONAL │       │
│  Construyo infraestructura │ Ubicación   Cusco, Perú      │       │
│  y software: de la capa de │ Formación   Ing. Sistemas    │       │
│  red a la interfaz.        │             UAC 2021–2026    │       │
│                            │ Enfoque     Infra · IA · Web │       │
│  [Descargar CV] [GitHub]   │ Estado      ● Disponible     │       │
│  [LinkedIn]  [Correo]      └────────────────────────────┘       │
├──────────────────────────────────────────────────────────────┤
│ 01 · Perfil … (siguiente sección)                                │
└──────────────────────────────────────────────────────────────┘
```

### Hero (mobile 360–767)

```
┌──────────────────────┐
│ WC  Cárdenas   [Menú] │
├──────────────────────┤
│ Ingeniero de Sistemas│
│ WILBERT JUNIOR       │
│ CÁRDENAS ALEJO       │
│ Construyo infraes-   │
│ tructura y software… │
│ [Descargar CV]       │
│ [GitHub] [LinkedIn]  │
│ ┌──────────────────┐ │
│ │ FICHA · REGISTRO │ │
│ │ Ubicación  Cusco │ │
│ │ Formación  UAC…  │ │
│ │ Enfoque    …     │ │
│ │ Estado ● Dispo.  │ │
│ └──────────────────┘ │
└──────────────────────┘
```

### Perfil — prosa + registro de experiencia (no grid de tarjetas)

```
Desktop:                       Mobile:
┌─ 01 · Perfil ─────────────┐  ┌─ 01 · Perfil ─┐
│ Bio (max-w-3xl, 3 párrafos│  │ Bio…          │
│  cortos y específicos)    │  │               │
│ ┌───────────────────────┐ │  │ 2025–2026     │
│ │ 2025–2026  Practicante│ │  │ Practicante TI│
│ │ TI · DTI UAC          │ │  │ DTI UAC       │
│ │ · 40% menos carga en  │ │  │ · 40% menos…  │
│ │   8 procesos          │ │  │               │
│ │ 2022–2025  Desarr.    │ │  │ 2022–2025     │
│ │ independiente         │ │  │ Desarr. indep.│
│ │ · 10+ sistemas…       │ │  │ · 10+ sistemas│
│ └───────────────────────┘ │  └───────────────┘
└───────────────────────────┘  (año a la izquierda
 (año en columna propia,       en desktop, arriba
  registro ruled, sin cards)   en mobile)
```

### Habilidades — índice técnico (dl/tabla, sin chips-pill ni cards)

```
Desktop (2 columnas de definición):        Mobile (1 columna):
┌─ 02 · Habilidades ──────────────────┐   ┌─ 02 · Habilidades ─┐
│ LENGUAJES                            │   │ LENGUAJES          │
│ Python Java TypeScript JavaScript    │   │ Python Java Type…  │
│ C# C++ PHP Kotlin Bash SQL …         │   │ C# C++ PHP …       │
│ ──────────────────────────────────── │   │ ────────────────── │
│ FRAMEWORKS                           │   │ FRAMEWORKS         │
│ React Next.js Angular Node.js …      │   │ React Next.js …    │
│ …                                    │   │ …                  │
│ (cada grupo: <dt> + <dd> con items   │   │ (ídem, apilado)    │
│  como texto simple separados por ·)  │   └────────────────────┘
│ + Sistemas operativos: lista simple  │
│   con enlaces a sitio oficial        │
└──────────────────────────────────────┘
```

### Proyectos — registros + tabla GitHub + enlaces Behance

```
Desktop:                                Mobile:
┌─ 03 · Proyectos ───────────────────┐  ┌─ 03 · Proyectos ────┐
│ [Registro destacado ancho:         │  │ Infraestructura     │
│  Infraestructura virtualizada 7VMs]│  │ virtualizada…       │
│ ┌────────────────────────────────┐ │  │ [Código]            │
│ │ Detección vehicular (tesis)    │ │  ├─────────────────────┤
│ │ YOLO · Qwen2.5-VL · Flask      │ │  │ Clasificación 27k…  │
│ │ [Código]                       │ │  │ …                   │
│ ├────────────────────────────────┤ │  ├─────────────────────┤
│ │ Clasificación 27,000+ imágenes │ │  │ GitHub (tabla)      │
│ ├────────────────────────────────┤ │  │ repo · lang · ★     │
│ │ GitHub: tabla repo|lang|★|fecha│ │  │ …                   │
│ ├────────────────────────────────┤ │  ├─────────────────────┤
│ │ Behance: lista de 5 enlaces    │ │  │ Behance: 5 enlaces  │
│ └────────────────────────────────┘ │  └─────────────────────┘
└────────────────────────────────────┘
```

### Certificaciones — acordeones nativos `<details>` (cero JS)

```
Desktop / Mobile (igual, 1 columna):
┌─ 04 · Certificaciones ──────────────┐
│ 74 certificados · 10 categorías     │  ← dato real de Drive, no hardcodeado
│ ▸ Ciberseguridad (12)               │
│ ▸ Infraestructura (8)               │
│ ▸ Desarrollo (15)  ← al abrir: lista│
│     de PDFs con enlace "Ver"        │
│ ▸ …                                 │
└─────────────────────────────────────┘
```

### Contacto — hoja de canales (lista ruled)

```
┌─ 05 · Contacto ─────────────────────┐
│ Disponible para proyectos freelance │
│ y posiciones full-time.             │
│ ┌─────────────────────────────────┐ │
│ │ Correo     WJ918xd@hotmail.com  │ │
│ │ WhatsApp   +51 975 604 394      │ │
│ │ LinkedIn   /in/wilbert-j001     │ │
│ │ GitHub     Hack-Gamer001        │ │
│ │ Behance    djmixwtffa20cb       │ │
│ │ Discord    ID 745369894492831815│ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Ritmo y espaciado

- Hero `py-24/py-32`; secciones de contenido `py-16`; contacto `py-12` — padding variable
  por tipo de sección (no uniforme).
- Cada sección: regla superior `--line` + título `h2` con numeración discreta
  (01–05) — la numeración es legítima: las secciones de un documento son secuencia real.
- Rompe-ritmo: el hero (oscuro-claro invertido? no — el hero usa `--surface` en el panel de
  ficha) y la tabla de GitHub son los dos momentos de estructura distinta.
- Un solo momento de movimiento: revelado escalonado del panel-ficha del hero al cargar
  (CSS, 200 ms por fila, `prefers-reduced-motion` → estático). Nada más se anima.

## 5. Principios

1. **El contenido manda**: listas, tablas y registros antes que tarjetas; cada bloque
   responde "¿qué información transporta?".
2. **Una sola voz**: español directo, específico, sin superlativos ni "apasionado por…".
3. **Datos verificables**: toda cifra sale de `cv/*.tex` o de la API de Drive en runtime.
   Las métricas inventadas (6+/4+ años, 30+/50+/15+) se eliminan sin sustituto numérico.
4. **Color semántico, no decorativo**: el verde solo marca disponibilidad; el slate marca
   interacción; el gris marca jerarquía.
5. **Accesibilidad de origen**: HTML semántico (nav/main/section/footer, dl, table,
   details), un h1, skip-link, foco visible de 2 capas, objetivos ≥24 px, contraste AA.
6. **JS mínimo**: server components por defecto; un único componente cliente (menú móvil).
   Expandibles con `<details>` nativo.

## 6. "Esto NO se hace"

- Acento morado/índigo/violeta; gradientes de texto; gradientes decorativos por tarjeta.
- Navbar glass/backdrop-blur; sombras glow; `hover:scale-*`; pills decorativas.
- Emojis o textos como iconos ("WA", "#"); marquesina infinita; blobs flotantes.
- Grid idéntico de 3 tarjetas con icono-en-cuadro; cards repetidas.
- Autoplay de carruseles; iframes eager sin `title`; contenido oculto que solo aparece con hover.
- Métricas sin fuente; copy de relleno; fechas de disponibilidad que caducan.
- GSAP/SplitText; Spline; `dangerouslySetInnerHTML` con contenido de usuario.
- Fetch de datos en `useEffect` cliente (todo fetch server-side con `revalidate`).

## 7. Alternativa descartada

**Tema oscuro técnico (conservar fondo actual + corregir tells).** Descartada: el fondo
dark-SaaS es en sí mismo el tell que dispara la auditoría (blobs, glow, gradientes por
tarjeta, gray-500 sobre gray-950 con 4.2:1). Corregirlo habría dejado un sitio "casi
igual". El cambio de tema a papel claro es lo que separa el resultado de la plantilla.

**Rutas por sección (`/proyectos`, `/certificaciones`).** Descartada: para un CV de una
página, una sola URL concentra autoridad, evita contenido delgado duplicado y simplifica;
las anclas ya dan URLs compartibles (`#proyectos`). Los subagentes SEO coinciden.

**Fraunces como display.** Descartada: la categoría editorial/lujo no corresponde al
subject (ingeniería de software/infraestructura); Bricolage Grotesque es la fila correcta
de la tabla y evita el clúster crema+serif+terracota.

## 8. Revisión contra los defaults de IA (frontend-design)

- ¿Clúster crema+serif+terracota? No: papel `#F8FAFC` + grotesco + slate, sin terracota.
- ¿Near-black + ácido? No: tema claro.
- ¿Broadsheet hairline + cero radio? Parcial: uso reglas como dispositivo documental, pero
  con radios sobrios (sm/md/lg) y paneles `--surface`, no es periódico.
- ¿Kit SaaS de cards? No: estructuras variadas (ficha, registro, índice dl, tabla,
  acordeón, hoja de canales).
- ¿Chrome de plantilla (eyebrows ALL-CAPS, "A · B · C", "WORD — fragment", mono decorativo,
  "→" en enlaces)? Se evitan: sin eyebrows en mayúsculas con tracking, sin punto-y-coma
  decorativo, sin flechas añadidas, mono solo en valores técnicos reales.

Plan revisado y aprobado contra `antislop-design` y `frontend-design`. Se ejecuta.