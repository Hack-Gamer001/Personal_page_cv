"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  AppWindow, ArrowUpRight, Box, Brain, ClipboardList, Cpu, ExternalLink, Github, Globe,
  LayoutDashboard, Lock, MapPin, MousePointerClick, Palette, PenTool, Server, Star, Zap,
} from "lucide-react";
import { PROJECTS, BEHANCE_WORKS, LINKS } from "@/app/lib/content";
import type { GithubRepo } from "@/app/lib/github";

interface ProjectsProps {
  repos: GithubRepo[];
}

// Textos usados si no se pasa la función de traducción
const TEXTS: Record<string, string> = {
  title: "Proyectos",
  subtitle: "Páginas web, aplicaciones, sistemas, infraestructura, IA aplicada y diseño 3D.",
  viewCode: "Código",
  viewSite: "Ver sitio",
  private: "Privado",
  github: "Repositorios en GitHub",
  viewProfile: "Ver perfil",
  behance: "Diseño en Behance",
  viewPortfolio: "Ver portafolio",
};

const THEMES = [
  { match: /proxmox|infraestructura|server/i, Icon: Server, gradient: "from-orange-600 to-amber-500" },
  { match: /yolo|vision|qwen|\bia\b|classif/i, Icon: Brain, gradient: "from-purple-600 to-violet-500" },
  { match: /gpu|passthrough|kvm|libvirt/i, Icon: Cpu, gradient: "from-green-600 to-emerald-500" },
  { match: /n8n|automatiza/i, Icon: Zap, gradient: "from-cyan-600 to-teal-500" },
  { match: /next|web|portfolio|portafolio/i, Icon: Globe, gradient: "from-blue-600 to-cyan-500" },
];

const DEFAULT_THEME = { Icon: Palette, gradient: "from-slate-600 to-slate-500" };

const WORKS = [
  { title: "Páginas web corporativas", category: "Web", Icon: Globe, gradient: "from-blue-600 to-cyan-500",
    description: "Sitios adaptables a celular y computadora para presentar negocios, servicios y marcas.",
    features: ["Diseño responsive", "Formularios de contacto", "SEO básico"] },
  { title: "Dashboards administrativos", category: "Web", Icon: LayoutDashboard, gradient: "from-indigo-600 to-blue-500",
    description: "Paneles para visualizar indicadores y gestionar la información de una organización.",
    features: ["Gráficos", "Reportes", "Roles de usuario"] },
  { title: "Aplicaciones móviles", category: "Apps", Icon: AppWindow, gradient: "from-violet-600 to-purple-500",
    description: "Aplicaciones con interfaces claras, navegación sencilla y conexión a base de datos.",
    features: ["Android", "Inicio de sesión", "Base de datos"] },
  { title: "Apps con GPS y mapas", category: "Apps", Icon: MapPin, gradient: "from-emerald-600 to-teal-500",
    description: "Soluciones que ubican usuarios o puntos de interés y muestran recorridos en el mapa.",
    features: ["Geolocalización", "Rutas", "Marcadores"] },
  { title: "Menús interactivos", category: "Web", Icon: MousePointerClick, gradient: "from-orange-600 to-amber-500",
    description: "Cartas digitales para explorar productos por categoría desde cualquier dispositivo.",
    features: ["Categorías", "Imágenes y precios", "Acceso por QR"] },
  { title: "Sistemas de registro", category: "Sistemas", Icon: ClipboardList, gradient: "from-rose-600 to-pink-500",
    description: "Sistemas para registrar, consultar y actualizar datos de personas, productos o actividades.",
    features: ["Validación de datos", "Búsqueda", "Exportación"] },
  { title: "Proyectos 3D", category: "3D y diseño", Icon: Box, gradient: "from-fuchsia-600 to-purple-500",
    description: "Escenas y piezas tridimensionales para visualizar ideas, espacios y productos.",
    features: ["Blender", "Materiales", "Renderizado"] },
  { title: "Modelado de objetos", category: "3D y diseño", Icon: PenTool, gradient: "from-slate-600 to-slate-500",
    description: "Creación de modelos digitales cuidando proporciones, detalle y presentación final.",
    features: ["Modelado", "Texturas", "Iluminación"] },
];

const FILTERS = ["Todos", "Web", "Apps", "Sistemas", "3D y diseño"];

const card =
  "group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 " +
  "hover:-translate-y-1 hover:border-brand hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none";

const button =
  "inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-ink " +
  "transition-colors duration-150 hover:border-brand hover:bg-raised";

function Thumbnail({ text, image, className = "aspect-video" }: { text: string; image?: string; className?: string }) {
  const { Icon, gradient } = THEMES.find((th) => th.match.test(text)) ?? DEFAULT_THEME;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <Icon className="h-10 w-10 text-white/90" />
      </span>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  );
}

function ProjectCard({
  project,
  t,
  featured = false,
}: {
  project: (typeof PROJECTS)[number];
  t: (key: string) => string;
  featured?: boolean;
}) {
  return (
    <article className={`${card} ${featured ? "grid md:grid-cols-2" : "flex flex-col"}`}>
      <Thumbnail
        text={`${project.title} ${project.stack.join(" ")}`}
        className={featured ? "min-h-56" : "aspect-video"}
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs text-muted">{project.period}</p>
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
          {project.stack.map((s) => (
            <li key={s} className="rounded-md border border-line bg-raised px-2 py-1 text-xs text-ink">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={button}>
              <Github className="h-4 w-4" aria-hidden="true" />
              {t("viewCode")}
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={button}>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {t("viewSite")}
            </a>
          )}
          {!project.github && !project.live && (
            <span className="inline-flex items-center gap-2 py-1.5 text-xs text-muted">
              <Lock className="h-4 w-4" aria-hidden="true" />
              {t("private")}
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
        {visible.map(({ title, category, description, features, Icon, gradient }) => (
          <li key={title} className={`${card} flex flex-col`}>
            <div className={`flex aspect-video items-center justify-center bg-gradient-to-br ${gradient}`}>
              <Icon aria-hidden="true" className="h-10 w-10 text-white transition-transform group-hover:scale-125" />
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

function BehancePreview({ url, title }: { url: string; title: string }) {
  const id = url.match(/\/gallery\/(\d+)/)?.[1];

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`${card} block h-full`}>
      {id ? (
        <iframe
          src={`https://www.behance.net/embed/project/${id}?ilo0=1`}
          title={title}
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none aspect-[404/316] w-full border-0"
        />
      ) : (
        <span className="flex aspect-[404/316] items-center justify-center bg-raised text-xs text-muted">
          Sin vista previa
        </span>
      )}
      <span className="block px-4 py-3 text-sm font-medium text-ink">{title}</span>
    </a>
  );
}

function BlockHeader({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="mb-4 mt-12 flex items-center justify-between gap-4 border-t border-line pt-6">
      <h3 className="font-display text-base font-bold text-ink">{title}</h3>
      <a href={href} target="_blank" rel="noopener noreferrer" className={button}>
        {label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Projects({ repos }: ProjectsProps) {
  const t = useTranslations("projects");
  const [featured, ...rest] = PROJECTS;

  // Creamos una función wrapper que llama a t con fallback
  const tFunc = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">03</p>
          <h2 id="proyectos-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {tFunc("title")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">{tFunc("subtitle")}</p>
        </header>

        {featured && <ProjectCard project={featured} t={tFunc} featured />}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} t={tFunc} />
          ))}
        </div>

        <Solutions />

        <BlockHeader title={tFunc("github")} href={LINKS.github} label={tFunc("viewProfile")} />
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

        <BlockHeader title={tFunc("behance")} href={LINKS.behance} label={tFunc("viewPortfolio")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEHANCE_WORKS.map((w) => (
            <li key={w.url}>
              <BehancePreview url={w.url} title={w.title} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}