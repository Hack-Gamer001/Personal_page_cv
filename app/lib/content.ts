/**
 * Fuente única de datos reales del portafolio.
 * Toda cifra sale de cv/CV_Wilbert_Cardenas_DevOps_AI_IT.tex o de la API de Drive.
 * No inventar métricas, clientes ni testimonios.
 */

export const PROFILE = {
  name: "Wilbert Junior Cárdenas Alejo",
  shortName: "Wilbert Cárdenas",
  role: "Ingeniero de Sistemas",
  roles: ["DevOps", "IA aplicada", "Full stack"],
  location: "Cusco, Perú",
  email: "WJ918xd@hotmail.com",
  phone: "+51 975 604 394",
  whatsappHandle: "@___W___Hack",
  availability: "Disponible para proyectos freelance y posiciones full-time.",
  summary:
    "Ingeniero de Sistemas senior con más de 6 años diseñando e implementando infraestructura crítica, pipelines de IA generativa y aplicaciones full stack escalables. Experto en arquitecturas de virtualización con Proxmox VE, orquestación contenerizada (Docker, Kubernetes) y visión computacional con modelos locales (YOLO, Qwen2.5-VL). Integro experiencia técnica con diseño gráfico y modelado 3D para crear soluciones completas desde la capa de red hasta la interfaz de usuario y entornos inmersivos.",
} as const;

export const LINKS = {
  github: "https://github.com/Hack-Gamer001",
  linkedin: "https://www.linkedin.com/in/wilbert-j001/",
  behance: "https://www.behance.net/djmixwtffa20cb",
  whatsapp: "https://wa.me/@___W___Hack",
  discord: "https://discordapp.com/users/745369894492831815",
  cv: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf",
  portfolioRepo: "https://github.com/Hack-Gamer001/Personal_page_cv",
  portfolioLive: "https://personal-page-cv.vercel.app",
} as const;

// Mapeo de locale a archivo CV con sufijo de idioma
export const CV_FILES: Record<string, string> = {
  es: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf",
  en: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_en.pdf",
  pt: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_pt.pdf",
  de: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_de.pdf",
  it: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_it.pdf",
  ru: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_ru.pdf",
  zh: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_zh.pdf",
  ja: "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_ja.pdf",
};

/** Métricas verificables del CV (.tex). Sin cifras inventadas. */
export const METRICS = [
  { value: "7", label: "VMs en Proxmox VE", source: "CV · Infraestructura virtualizada" },
  { value: "27,000+", label: "imágenes clasificadas con Qwen2.5-VL", source: "CV · Clasificación visual" },
  { value: "40%", label: "menos carga manual en 8 procesos (DTI UAC)", source: "CV · Experiencia" },
  { value: "10+", label: "sistemas de gestión entregados como freelance", source: "CV · Experiencia" },
] as const;

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  highlights: string[];
}

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    period: "Oct 2025 – Ene 2026",
    role: "Practicante de infraestructura TI y automatización",
    org: "Dirección de Tecnologías de la Información — Universidad Andina del Cusco",
    highlights: [
      "Workflows de automatización con n8n y Google Apps Script: 40% menos carga manual en 8 procesos administrativos recurrentes.",
      "Gestión de 5+ servicios con Docker y Nginx como reverse proxy para despliegue de aplicaciones web.",
      "Integraciones entre 4 sistemas institucionales vía REST APIs y Node.js con MySQL.",
      "Informe técnico con 8 propuestas de mejora tecnológica, con cronogramas y análisis de viabilidad.",
    ],
  },
  {
    period: "2022 – 2025",
    role: "Desarrollador de software independiente y consultor creativo",
    org: "Freelance — Cusco, Perú",
    highlights: [
      "10+ sistemas de gestión y e-commerce con Java, Laravel, React y PostgreSQL para clientes locales.",
      "3+ aplicaciones Android nativas con Kotlin, REST APIs y almacenamiento SQLite persistente.",
      "Arquitecturas MVC en 5+ lenguajes (Java, PHP, Python, C#, JavaScript) orientadas a mantenimiento a largo plazo.",
      "Producción de contenido audiovisual comercial con After Effects, Premiere Pro y Photoshop.",
    ],
  },
] as const;

export const EDUCATION = {
  degree: "Ingeniería de Sistemas",
  org: "Universidad Andina del Cusco",
  period: "2021 – 2026",
  thesis:
    "Tesis: detección vehicular con YOLO y Qwen2.5-VL para análisis de tráfico urbano; infraestructura de 7 VMs con Proxmox VE (DNS, correo, web, VoIP y monitoreo).",
} as const;

export interface SkillGroup {
  category: string;
  items: string[];
}

/** Grupos alineados al CV (.tex:231-266). Items no presentes en el CV fueron retirados. */
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: "Lenguajes",
    items: ["Python", "Java", "TypeScript", "JavaScript", "PHP", "Kotlin", "C#", "C++", "Bash", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Angular", "Node.js", "Spring Boot", "Laravel", "Flask", "FastAPI", "PyTorch", "TensorFlow", "OpenCV"],
  },
  {
    category: "Infraestructura y DevOps",
    items: ["Proxmox VE", "Docker", "Kubernetes", "Nginx", "Linux", "TrueNAS/ZFS", "BIND9", "Tailscale", "n8n", "Cloudflare", "Vercel"],
  },
  {
    category: "Inteligencia artificial",
    items: ["YOLO", "Qwen2.5-VL", "LM Studio", "Ollama", "Stable Diffusion", "ComfyUI", "PaddleOCR", "LangChain", "Hugging Face"],
  },
  {
    category: "Redes y ciberseguridad",
    items: ["Cisco Packet Tracer", "Inter-VLAN", "Subnetting", "Wireshark", "Kali Linux", "Ethical hacking", "SSH", "Firewall"],
  },
  {
    category: "Bases de datos",
    items: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB", "SQLite", "Redis", "Firebase"],
  },
  {
    category: "Diseño y audiovisual",
    items: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Figma", "Blender", "Unity", "Unreal Engine"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman", "DBeaver", "Jupyter", "Vercel"],
  },
] as const;

export interface OsItem {
  name: string;
  use: string;
  url: string;
}

export const OS_LIST: readonly OsItem[] = [
  { name: "EndeavourOS / Arch", use: "Escritorio principal", url: "https://endeavouros.com" },
  { name: "Fedora Server", use: "VMs en Proxmox", url: "https://fedoraproject.org/server" },
  { name: "Debian / Ubuntu", use: "Servidores y Docker", url: "https://www.debian.org" },
  { name: "Kali Linux", use: "Ciberseguridad", url: "https://www.kali.org" },
  { name: "Windows 11", use: "Gaming y Adobe", url: "https://www.microsoft.com/windows/windows-11" },
  { name: "Android / Termux", use: "Linux en tablet", url: "https://termux.dev" },
] as const;

export interface ProjectItem {
  title: string;
  period: string;
  stack: string[];
  highlights: string[];
  github: string | null;
  live: string | null;
}

/** Proyectos del CV (.tex:147-212). Enlaces reales; null = privado/no publicado. */
export const PROJECTS: readonly ProjectItem[] = [
  {
    title: "Infraestructura de red virtualizada empresarial",
    period: "2024 – 2025",
    stack: ["Proxmox VE", "Docker", "BIND9", "Postfix", "Tailscale", "TrueNAS/ZFS", "Zabbix", "FreePBX"],
    highlights: [
      "7 VMs desplegadas: DNS/BIND9, servidor de correo Postfix/Dovecot, Apache con SNI, VoIP FreePBX, monitoreo Zabbix y VPN Tailscale como subnet router.",
      "Almacenamiento TrueNAS Scale con ZFS RAIDZ1 para servidor de producción en casa.",
      "GPU passthrough dinámico de RTX 5080 a VM Windows 11 vía hooks de libvirt en Arch Linux.",
    ],
    github: LINKS.github,
    live: null,
  },
  {
    title: "Detección vehicular — tráfico urbano (tesis UAC)",
    period: "2025 – 2026",
    stack: ["Python", "YOLO", "Qwen2.5-VL", "OpenCV", "Flask", "REST API"],
    highlights: [
      "Sistema de detección en tiempo real con YOLO y Qwen2.5-VL para clasificación multiclase de vehículos con precisión operativa bajo tráfico real.",
      "Pipeline completo con OpenCV que genera reportes automatizados de flujo vehicular.",
    ],
    github: LINKS.github,
    live: null,
  },
  {
    title: "Clasificación visual con LLM multimodal",
    period: "2024 – 2025",
    stack: ["Python", "Flask", "Qwen2.5-VL-7B", "pysmb", "TrueNAS", "SMB"],
    highlights: [
      "Clasificación de 27,000+ imágenes con Qwen2.5-VL-7B local sobre almacenamiento SMB en TrueNAS.",
      "Ingeniería de prompts por categoría con control de calidad semisupervisado.",
    ],
    github: null,
    live: null,
  },
  {
    title: "Ecosistema de IA generativa y agentes conversacionales",
    period: "2024 – 2025",
    stack: ["LM Studio", "Ollama", "Stable Diffusion", "ComfyUI", "YOLO", "Python"],
    highlights: [
      "Agentes y chatbots con LLMs locales vía LM Studio y Ollama, sin dependencia de APIs externas.",
      "Pipelines de generación de imagen y video con Stable Diffusion y ComfyUI.",
      "Modelo YOLO entrenado con dataset propio para identificación de variedades de fruta.",
    ],
    github: LINKS.github,
    live: null,
  },
  {
    title: "Entornos inmersivos de realidad virtual y aumentada",
    period: "2023 – 2025",
    stack: ["Blender", "Unity", "Unreal Engine", "Meta Quest 3", "C#"],
    highlights: [
      "Modelado de entornos 3D en Blender optimizados para Meta Quest 3 con 6 grados de libertad.",
      "Experiencias VR en Unity con C#, gestión de escenas e interacción con controladores.",
    ],
    github: null,
    live: null,
  },
  {
    title: "Portafolio profesional con integraciones de terceros",
    period: "2025 – 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "GitHub API", "Google Drive API"],
    highlights: [
      "Portafolio con Next.js y TypeScript, desplegado vía CI/CD desde GitHub a Vercel.",
      "Integración con GitHub API, embeds de Behance y certificaciones dinámicas vía Google Drive API.",
    ],
    github: LINKS.portfolioRepo,
    live: LINKS.portfolioLive,
  },
] as const;

export interface BehanceItem {
  title: string;
  url: string;
}

/** Galerías reales de Behance (extraídas del sitio anterior). */
export const BEHANCE_WORKS: readonly BehanceItem[] = [
  { title: "Edición — Invitación Juegos Deportivos", url: "https://www.behance.net/gallery/234780947/Edicion-Invitacion-Juegos-Deportivos" },
  { title: "Edit con modelado y reflejos", url: "https://www.behance.net/gallery/234782503/Edit-con-modelado-y-reflejos" },
  { title: "Edit fotográfico atardecer", url: "https://www.behance.net/gallery/234784579/Edit-Fotografico-Atardecer" },
  { title: "Edit Gwen Stacy", url: "https://www.behance.net/gallery/234790025/Edit-Gwen-Stacy" },
  { title: "Edit 3D personal", url: "https://www.behance.net/gallery/234780665/Edit-3D-personal" },
] as const;

export interface ChannelItem {
  label: string;
  value: string;
  href: string;
}

export const CHANNELS: readonly ChannelItem[] = [
  { label: "Correo", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "WhatsApp", value: PROFILE.whatsappHandle, href: LINKS.whatsapp },
  { label: "LinkedIn", value: "linkedin.com/in/wilbert-j001", href: LINKS.linkedin },
  { label: "GitHub", value: "github.com/Hack-Gamer001", href: LINKS.github },
  { label: "Behance", value: "behance.net/djmixwtffa20cb", href: LINKS.behance },
  { label: "Discord", value: "wilbert #001", href: LINKS.discord },
] as const;

// Force Vercel cache bust: WhatsApp handle updated to @___W___Hack

export const NAV_SECTIONS = [
  { id: "perfil", label: "Perfil" },
  { id: "habilidades", label: "Habilidades" },
  { id: "proyectos", label: "Proyectos" },
  { id: "certificaciones", label: "Certificaciones" },
  { id: "contacto", label: "Contacto" },
] as const;
