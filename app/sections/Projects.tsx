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

// Textos de respaldo si faltara la traducción (los reales viven en i18n/messages)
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
  solutionsTitle: "Soluciones que he construido",
  repoLoadFailed: "No fue posible cargar los repositorios en este momento.",
  noPreview: "Sin vista previa",
};

const THEMES = [
  { match: /proxmox|infraestructura|server/i, Icon: Server, gradient: "from-orange-600 to-amber-500" },
  { match: /yolo|vision|qwen|\bia\b|classif/i, Icon: Brain, gradient: "from-purple-600 to-violet-500" },
  { match: /gpu|passthrough|kvm|libvirt/i, Icon: Cpu, gradient: "from-green-600 to-emerald-500" },
  { match: /n8n|automatiza/i, Icon: Zap, gradient: "from-cyan-600 to-teal-500" },
  { match: /next|web|portfolio|portafolio/i, Icon: Globe, gradient: "from-blue-600 to-cyan-500" },
];

const DEFAULT_THEME = { Icon: Palette, gradient: "from-slate-600 to-slate-500" };

// Soluciones: textos en i18n (projects.works.N.*); catId agrupa los filtros
const WORKS = [
  { id: 1, catId: "web", Icon: Globe, gradient: "from-blue-600 to-cyan-500" },
  { id: 2, catId: "web", Icon: LayoutDashboard, gradient: "from-indigo-600 to-blue-500" },
  { id: 3, catId: "apps", Icon: AppWindow, gradient: "from-violet-600 to-purple-500" },
  { id: 4, catId: "apps", Icon: MapPin, gradient: "from-emerald-600 to-teal-500" },
  { id: 5, catId: "web", Icon: MousePointerClick, gradient: "from-orange-600 to-amber-500" },
  { id: 6, catId: "systems", Icon: ClipboardList, gradient: "from-rose-600 to-pink-500" },
  { id: 7, catId: "design3d", Icon: Box, gradient: "from-fuchsia-600 to-purple-500" },
  { id: 8, catId: "design3d", Icon: PenTool, gradient: "from-slate-600 to-slate-500" },
];

const FILTER_IDS = ["all", "web", "apps", "systems", "design3d"] as const;
const FILTER_LABEL_KEY: Record<string, string> = {
  all: "all", web: "web", apps: "apps", systems: "systems", design3d: "design3D",
};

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
  idx,
  featured = false,
}: {
  project: (typeof PROJECTS)[number];
  t: (key: string) => string;
  idx: number;
  featured?: boolean;
}) {
  return (
    <article className={`${card} ${featured ? "grid md:grid-cols-2" : "flex flex-col"}`}>
      <Thumbnail
        text={project.stack.join(" ")}
        className={featured ? "min-h-56" : "aspect-video"}
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs text-muted">{project.period}</p>
        <h3 className={`mt-1 font-display font-bold text-ink ${featured ? "text-xl" : "text-base"}`}>
          {t(`item.${idx}.title`)}
        </h3>
        <ul className="mt-3 flex-1 space-y-1.5">
          {project.highlights.map((_, j) => (
            <li key={j} className="flex gap-2 text-sm leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
              {t(`item.${idx}.h.${j + 1}`)}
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
  const t = useTranslations("projects");
  const tr = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
  const [filter, setFilter] = useState<string>("all");
  const visible = WORKS.filter((w) => filter === "all" || w.catId === filter);

  return (
    <div className="mt-12 border-t border-line pt-6">
      <h3 className="font-display text-base font-bold text-ink">{tr("solutionsTitle")}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {FILTER_IDS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-surface"
          >
            {tr(FILTER_LABEL_KEY[f] ?? f)}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(({ id, catId, Icon, gradient }) => (
          <li key={id} className={`${card} flex flex-col`}>
            <div className={`flex aspect-video items-center justify-center bg-gradient-to-br ${gradient}`}>
              <Icon aria-hidden="true" className="h-10 w-10 text-white transition-transform group-hover:scale-125" />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-semibold text-brand">{tr(FILTER_LABEL_KEY[catId] ?? catId)}</p>
              <h4 className="mt-1 text-sm font-bold text-ink">{tr(`works.${id}.title`)}</h4>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{tr(`works.${id}.desc`)}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="rounded border border-line bg-raised px-2 py-0.5 text-[11px] text-ink">
                    {tr(`works.${id}.f.${n}`)}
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
  const t = useTranslations("projects");
  let noPreview = TEXTS["noPreview"];
  try {
    noPreview = t("noPreview");
  } catch {
    /* se mantiene el respaldo */
  }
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
          {noPreview}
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

  // Wrapper con respaldo al español si faltara una clave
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

        {featured && <ProjectCard project={featured} t={tFunc} idx={1} featured />}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <ProjectCard key={i} project={p} t={tFunc} idx={i + 2} />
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
          <p className="text-sm text-muted">{tFunc("repoLoadFailed")}</p>
        )}

        <BlockHeader title={tFunc("behance")} href={LINKS.behance} label={tFunc("viewPortfolio")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEHANCE_WORKS.map((w, i) => (
            <li key={w.url}>
              <BehancePreview url={w.url} title={tFunc(`behanceWork.${i + 1}`)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}