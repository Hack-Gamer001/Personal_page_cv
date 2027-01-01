<div align="center">

# 🌐 Personal Portfolio — Wilbert Cárdenas

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

[![Deploy](https://img.shields.io/badge/🚀_Live_Demo-personal--page--cv.vercel.app-blue?style=for-the-badge)](https://personal-page-cv.vercel.app)

Portafolio profesional de **Wilbert Junior Cárdenas Alejo**, Ingeniero de Sistemas especializado en:

- **Infraestructura & DevOps** — Proxmox VE, Docker, Kubernetes, Tailscale, Linux enterprise
- **Inteligencia Artificial Aplicada** — YOLO, Qwen2.5-VL, LLMs locales, pipelines de visión computacional
- **Desarrollo Full Stack** — Next.js, React, Node.js, Python, APIs RESTful
- **Diseño Digital & 3D** — Blender, Figma, UI/UX, motion graphics

</div>

---

## ✨ Secciones

| Página | Descripción |
|--------|-------------|
| 🏠 **Home** | Presentación, estadísticas profesionales y enlaces principales |
| 👤 **About** | Trayectoria profesional, experiencia y áreas de expertise |
| 🛠️ **Skills** | Stack técnico completo con más de 50 tecnologías dominadas |
| 📁 **Projects** | Galería de proyectos con GitHub, descripción y tecnologías |
| 📪 **Certifications** | Certificaciones cargadas dinámicamente desde Google Drive |
| 📬 **Contact** | Redes profesionales y servicios disponibles |

---

## 🚀 Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Next.js | 14+ (App Router) | Framework principal con SSR/SSG |
| TypeScript | 5.x | Tipado estricto en toda la base de código |
| Tailwind CSS | 3.4 | Estilizado utilitario y consistente |
| React | 19 | UI Library con hooks optimizados |
| GSAP | 3.15 | Animaciones y scroll triggers |
| Lucide React | 0.513 | Icons SVG optimizados |
| Vercel | — | Deploy con CI/CD automático |

---

## 🔧 Tecnologías Principales

### Desarrollo
```
React • Next.js • TypeScript • Node.js • 
Python • Java • Spring Boot • Laravel • 
MySQL • PostgreSQL • MongoDB
```

### Infraestructura & DevOps
```
Proxmox VE • Docker • Kubernetes • 
Linux (EndeavourOS, Fedora, Debian) • 
TrueNAS/ZFS • Nginx • BIND9 • 
Tailscale • Zabbix • LVM • 
VPN • Cloudflare
```

### Inteligencia Artificial
```
YOLO • Qwen2.5-VL • LM Studio • 
Ollama • Stable Diffusion • ComfyUI • 
PaddleOCR • OpenCV • PyTorch • LangChain
```

### Diseño & Multimedia
```
Figma • Blender • Adobe Suite • 
Three.js (Spline) • GSAP
```

---

## 🏗️ Instalación Local

```bash
# Clonar el repositorio
git clone https://github.com/Hack-Gamer001/Personal_page_cv.git
cd Personal_page_cv

# Instalar dependencias
npm install

# Configurar variables de entorno (opcional para certificaciones)
cp .env.example .env.local
# Editar GOOGLE_API_KEY y GOOGLE_DRIVE_FOLDER_ID

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📁 Estructura del Proyecto (App Router - Next.js 14+)

```
├── app/                      # App Router principal
│   ├── sections/            # Componentes de página
│   │   ├── Home.tsx         # Landing page con hero y stats
│   │   ├── About.tsx        # Perfil profesional y experiencia
│   │   ├── Skills.tsx       # Habilidades técnicas por categoría
│   │   ├── Projects.tsx     # Galería de proyectos
│   │   ├── Certifications.tsx # Certificaciones desde Google Drive
│   │   └── Contact.tsx      # Información de contacto
│   ├── page.tsx             # Ruta principal
│   ├── layout.tsx           # Layout raíz con SEO
│   └── globals.css          # Estilos globales
├── components/               # Componentes reutilizables
│   ├── SplineViewer.tsx     # Integración Spline 3D
│   ├── SplineTarjeta1.tsx   # Componente iframe Spline
│   └── SplitText.tsx        # Animación GSAP de texto
├── cv/                       # CV y documentos profesionales
├── public/                   # Assets estáticos
├── styles/                   # Estilos adicionales
├── tailwind.config.js       # Configuración Tailwind
├── next.config.ts           # Configuración Next.js
└── tsconfig.json            # Configuración TypeScript
```

---

## 🎨 Características Técnicas

- **SSR/SSG**: Generación estática con server-side rendering
- **Optimización de imágenes**: RemotePatterns para Spline y fuentes externas
- **Dark Mode**: Tema oscuro con paleta personalizada
- **Responsive Design**: Mobile-first con breakpoints sm/md/lg/xl
- **Accesibilidad**: Semantic HTML y enfoque en experiencia de usuario
- **Type Safety**: TypeScript estricto con tipos exhaustivos
- **Animaciones**: GSAP con ScrollTrigger para experiencia interactiva

---

---

## 🔒 Seguridad (STIX Framework)

### Headers de Seguridad Implementados

El sitio implementa las siguientes medidas de seguridad basadas en el framework **STIX (Structured Threat Information)**:

| Header | Valor | Propósito |
|--------|-------|-----------|
| `X-Frame-Options` | `DENY` | Previene ataques de clickjacking |
| `X-Content-Type-Options` | `nosniff` | Evita MIME-sniffing |
| `X-XSS-Protection` | `1; mode=block` | Protección contra XSS en navegadores legacy |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Control de referrer |
| `Permissions-Policy` | `geolocation=(), microphone=(), camera=()` | Restricción de APIs sensibles |
| `Content-Security-Policy` | `default-src 'self'` | Cumplimiento CSP básico |

### Prácticas de Seguridad

- ✅ **HTTPS obligatorio** en producción (Vercel)
- ✅ **CSRF protection** vía tokens de sesión
- ✅ **Input sanitization** en formularios
- ✅ **Content Security Policy** implementado
- ✅ **Subresource Integrity** para recursos externos
- ✅ **Dependency audit** con npm audit (CI/CD)
- ✅ **TypeScript strict mode** para evitar tipos `any`
- ✅ **ESLint security rules** habilitados

### Reportar vulnerabilidades

Si descubres una vulnerabilidad de seguridad, por favor contáctame a través de:
- LinkedIn: [linkedin.com/in/wilbert-j001](https://www.linkedin.com/in/wilbert-j001/)

---

## 🔗 Enlaces Profesionales

| Plataforma | Enlace |
|------------|----------|
| 🌐 **Portfolio** | [personal-page-cv.vercel.app](https://personal-page-cv.vercel.app) |
| 💼 **LinkedIn** | [linkedin.com/in/wilbert-j001](https://www.linkedin.com/in/wilbert-j001/) |
| 💻 **GitHub** | [github.com/Hack-Gamer001](https://github.com/Hack-Gamer001) |
| 🎨 **Behance** | [behance.net/djmixwtffa20cb](https://www.behance.net/djmixwtffa20cb) |
| 📄 **CV (PDF)** | [Descargar CV](https://raw.githubusercontent.com/Hack-Gamer001/Personal_page_cv/main/cv/CV_Wilbert_Cardenas_DevOps_AI_IT.pdf) |

---

## 📊 Métricas de Desempeño

- **Tiempo de carga**: < 1.5s en dispositivos móviles
- **Web Vitals**: Core Web Vitals optimizados
- **Hosting**: Vercel con CDN global
- **Deploy**: CI/CD automático desde `main`

---

<dir align="center">
<sub>Desarrollado por Wilbert Cárdenas • Cusco, Perú 🇵🇪 • [Contacto](https://www.linkedin.com/in/wilbert-j001/)</sub>
</dir>
 
