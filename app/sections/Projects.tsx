"use client";

import { useState } from "react";
import {
  AppWindow, ArrowUpRight, Box, Brain, ClipboardList, Cpu, ExternalLink, Github, Globe,
  LayoutDashboard, Lock, MapPin, MousePointerClick, Palette, PenTool, Server, Star, Zap,
  type LucideIcon,
} from "lucide-react";
import { PROJECTS, BEHANCE_WORKS, LINKS } from "@/app/lib/content";
import type { GithubRepo } from "@/app/lib/github";

/**
 * Proyectos: destacado, cuadrícula con miniaturas, soluciones construidas
 * (con filtros), repositorios de GitHub y trabajos de Behance.
 */

// Capturas propias en public/proyectos/ (palabra del título -> archivo)
const IMAGES: Record<string, string> = {
  proxmox: "/proyectos/proxmox.png",
  yolo: "/proyectos/yolo.png",
  portfolio: "/proyectos/portafolio.png",
  portafolio: "/proyectos/portafolio.png",
  passthrough: "/proyectos/gpu.png",
  anime: "/proyectos/anime.png",
  automatiza: "/proyectos/dti.png",
};

// Portada cuando no hay imagen
const THEMES = [
  { match: /proxmox|infraestructura|server/i, Icon: Server, gradient: "from-orange-600 to-amber-500" },
  { match: /yolo|vision|qwen|\bia\b|classif/i, Icon: Brain, gradient: "from-purple-600 to-violet-500" },
  { match: /gpu|passthrough|kvm|libvirt/i, Icon: Cpu, gradient: "from-green-600 to-emerald-500" },
  { match: /n8n|automatiza/i, Icon: Zap, gradient: "from-cyan-600 to-teal-500" },
  { match: /next|web|portfolio|portafolio/i, Icon: Globe, gradient: "from-blue-600 to-cyan-500" },
];

const DEFAULT_THEME = { Icon: Palette, gradient: "from-slate-600 to-slate-500" };

type Work = {
  title: string;
  category: "Web" | "Apps" | "Sistemas" | "3D y diseño";
  description: string;
  features: string[];
  Icon: LucideIcon;
  gradient: string;
  image?: string; // ejemplo: "/proyectos/dashboard.png"
};

const WORKS: Work[] = [
  {
    title: "Páginas web corporativas",
    category: "Web",
    description: "Sitios adaptables a celular y computadora para presentar negocios, servicios y marcas.",
    features: ["Diseño responsive", "Formularios de contacto", "SEO básico"],
    Icon: Globe,
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    title: "Dashboards administrativos",
    category: "Web",
    description: "Paneles para visualizar indicadores y gestionar la información de una organización.",
    features: ["Gráficos", "Reportes", "Roles de usuario"],
    Icon: LayoutDashboard,
    gradient: "from-indigo-600 to-blue-500",
  },
  {
    title: "Aplicaciones móviles",
    category: "Apps",
    description: "Aplicaciones con interfaces claras, navegación sencilla y conexión a base de datos.",
    features: ["Android", "Inicio de sesión", "Base de datos"],
    Icon: AppWindow,
    gradient: "from-violet-600 to-purple-500",
  },
  {
    title: "Apps con GPS y mapas",
    category: "Apps",
    description: "Soluciones que ubican usuarios o puntos de interés y muestran recorridos en el mapa.",
    features: ["Geolocalización", "Rutas", "Marcadores"],
    Icon: MapPin,
    gradient: "from-emerald-600 to-teal-500",
  },
  {
    title: "Menús interactivos",
    category: "Web",
    description: "Cartas digitales para explorar productos por categoría desde cualquier dispositivo.",
    features: ["Categorías", "Imágenes y precios", "Acceso por QR"],
    Icon: MousePointerClick,
    gradient: "from-orange-600 to-amber-500",
  },
  {
    title: "Sistemas de registro",
    category: "Sistemas",
    description: "Sistemas para registrar, consultar y actualizar datos de personas, productos o actividades.",
    features: ["Validación de datos", "Búsqueda", "Exportación"],
    Icon: ClipboardList,
    gradient: "from-rose-600 to-pink-500",
  },
  {
    title: "Proyectos 3D",
    category: "3D y diseño",
    description: "Escenas y piezas tridimensionales para visualizar ideas, espacios y productos.",
    features: ["Blender", "Materiales", "Renderizado"],
    Icon: Box,
    gradient: "from-fuchsia-600 to-purple-500",
  },
  {
    title: "Modelado de objetos",
    category: "3D y diseño",
    description: "Creación de modelos digitales cuidando proporciones, detalle y presentación final.",
    features: ["Modelado", "Texturas", "Iluminación"],
    Icon: PenTool,
    gradient: "from-slate-600 to-slate-500",
  },
];

const FILTERS = ["Todos", "Web", "Apps", "Sistemas", "3D y diseño"];

const card =
  "group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 " +
  "hover:-translate-y-1 hover:border-brand hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none";

const button =
  "inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-ink " +
  "transition-colors duration-150 hover:border-brand hover:bg-raised";

function Thumbnail({ text, image, className = "aspect-video" }: { text: string; image?: string; className?: string }) {
  const { Icon, gradient } = THEMES.find((t) => t.match.test(text)) ?? DEFAULT_THEME;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <Icon className="h-10 w-10 text-white/90" />
      </span>
      {image && (
        // Si la imagen no existe, queda visible la portada de atrás
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      )}
    </div>
  );
}

function ProjectCard({ project, featured = false }: { project: (typeof PROJECTS)[number]; featured?: boolean }) {
  const title = project.title.toLowerCase();
  const image = Object.entries(IMAGES).find(([key]) => title.includes(key))?.[1];

  return (
    <article className={`${card} ${featured ? "grid md:grid-cols-2" : "flex flex-col"}`}>
      <Thumbnail
        text={`${project.title} ${project.stack.join(" ")}`}
        image={image}
        className={featured ? "min-h-56" : "aspect-video"}
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs text-muted">
          {featured && <span className="mr-2 font-semibold text-brand">Destacado</span>}
          {project.period}
        </p>
        <h3 className={`mt-1 font-display font-bold text-ink ${featured ? "text-xl" : "text-base"}`}>
          {project.title}
        </h3>
        <ul className="mt-3 flex-1 space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md border border-line bg-raised px-2 py-1 text-xs text-ink">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={button}>
              <Github className="h-4 w-4" aria-hidden="true" />
              Código
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={button}>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Ver sitio
            </a>
          )}
          {!project.github && !project.live && (
            <span className="inline-flex items-center gap-2 py-1.5 text-xs text-muted">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Privado
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function Solutions() {
  const [filter, setFilter] = useState("Todos");
  const visible = WORKS.filter((w) => filter === "Todos" || w.category === filter);

  return (
    <div className="mt-12 border-t border-line pt-6">
      <h3 className="font-display text-base font-bold text-ink">Soluciones que he construido</h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-surface"
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(({ title, category, description, features, Icon, gradient, image }) => (
          <li key={title} className={`${card} flex flex-col`}>
            <div className={`flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${gradient}`}>
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image} alt={`Captura de ${title}`} loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <Icon aria-hidden="true" className="h-10 w-10 text-white transition-transform duration-300 group-hover:scale-125" />
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-semibold text-brand">{category}</p>
              <h4 className="mt-1 text-sm font-bold text-ink">{title}</h4>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{description}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {features.map((f) => (
                  <li key={f} className="rounded border border-line bg-raised px-2 py-0.5 text-[11px] text-ink">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlockHeader({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="mb-4 mt-12 flex items-center justify-between border-t border-line pt-6">
      <h3 className="font-display text-base font-bold text-ink">{title}</h3>
      <a href={href} target="_blank" rel="noopener noreferrer" className={button}>
        {label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Projects({ repos }: { repos: GithubRepo[] }) {
  const [featured, ...rest] = PROJECTS;

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">03</p>
          <h2 id="proyectos-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Proyectos
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">
            Páginas web, aplicaciones, sistemas, infraestructura, IA aplicada y diseño 3D.
          </p>
        </header>

        {featured && <ProjectCard project={featured} featured />}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        <Solutions />

        <BlockHeader title="Repositorios en GitHub" href={LINKS.github} label="Ver perfil" />
        {repos.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className={`${card} flex h-full flex-col`}>
                  <Thumbnail
                    text={`${repo.name} ${repo.language ?? ""}`}
                    image={`https://opengraph.githubassets.com/1${new URL(repo.html_url).pathname}`}
                    className="aspect-[2/1]"
                  />
                  <span className="flex flex-1 flex-col gap-1 p-4">
                    <span className="truncate text-sm font-semibold text-ink">{repo.name}</span>
                    {repo.description && <span className="line-clamp-2 text-xs text-muted">{repo.description}</span>}
                    <span className="mt-auto flex items-center justify-between pt-2 text-xs text-muted">
                      {repo.language ?? "—"}
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">No fue posible cargar los repositorios en este momento.</p>
        )}

        <BlockHeader title="Diseño en Behance" href={LINKS.behance} label="Ver portafolio" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BEHANCE_WORKS.map((w) => (
            <li key={w.url}>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className={`${card} block h-full`}>
                <Thumbnail text="diseño" />
                <span className="block p-4 text-sm font-semibold text-ink">{w.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}