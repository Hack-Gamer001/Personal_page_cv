"use client";

import { useTranslations, useLocale } from "next-intl";
import { AppWindow, ArrowRight, Download, Github, Globe, Linkedin, Mail, Server } from "lucide-react";
import { PROFILE, LINKS, CV_FILES } from "@/app/lib/content";

/** Inicio: propuesta de valor, servicios, acciones, tecnologías y ficha. */

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const STACK = [
  ["React", `${DEVICON}/react/react-original.svg`],
  ["Java", `${DEVICON}/java/java-original.svg`],
  ["Python", `${DEVICON}/python/python-original.svg`],
  ["Kotlin", `${DEVICON}/kotlin/kotlin-original.svg`],
  ["Docker", `${DEVICON}/docker/docker-original.svg`],
  ["Arch Linux", "https://cdn.simpleicons.org/archlinux"],
];

// Los textos viven en i18n/messages/*.json (namespace hero.*)
const SERVICES = [
  { id: "web", Icon: Globe },
  { id: "apps", Icon: AppWindow },
  { id: "infra", Icon: Server },
];

const FICHA = [
  { labelKey: "ficha.location", value: PROFILE.location },
  { labelKey: "ficha.track", valueKey: "ficha.trackValue" },
  { labelKey: "ficha.focus", valueKey: "ficha.focusValue" },
  { labelKey: "ficha.system", valueKey: "ficha.systemValue" },
];

const secondary =
  "inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold " +
  "text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-accent";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

// Textos con fallback al español original (diseño idéntico)
const TEXTS: Record<string, string> = {
  available: "Disponible para empleo y proyectos freelance",
  name: "Wilbert Junior",
  surname: "Cárdenas Alejo",
  role: "Desarrollador full stack e infraestructura",
  description: "Construyo páginas web, aplicaciones y sistemas de gestión, y configuro los servidores donde funcionan. Ayudo a negocios e instituciones a ordenar y automatizar su trabajo.",
  viewProjects: "Ver proyectos",
  downloadCV: "Descargar CV",
  contactMe: "Contactarme",
  github: "GitHub",
  linkedin: "LinkedIn",
};

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  
  // URL del CV según el idioma actual
  const cvUrl = CV_FILES[locale] || "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf";
  
  const tr = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
  
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 animate-float rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 animate-float-slow rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="animate-fade-up mb-4 flex items-center gap-2 text-sm font-medium text-muted">
            <span aria-hidden="true" className="status-dot inline-block h-2 w-2 rounded-full bg-status" />
            {tr("available")}
          </p>
          <h1
            id="hero-titulo"
            className="animate-fade-up font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.875rem]"
            style={delay(80)}
          >
            {tr("name")}
            <br />
            <span className="text-gradient">{tr("surname")}</span>
          </h1>
          <p className="animate-fade-up mt-4 font-display text-lg font-bold text-ink sm:text-xl" style={delay(160)}>
            {tr("role")}
          </p>
          <p className="animate-fade-up mt-4 max-w-prose text-base leading-relaxed text-muted sm:text-lg" style={delay(240)}>
            {tr("description")}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={delay(320)}>
            <a href="#proyectos" className="btn-glow group inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white">
              {tr("viewProjects")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={cvUrl} download={cvUrl.split("/").pop()} className={secondary}>
              <Download className="h-4 w-4" aria-hidden="true" />
              {tr("downloadCV")}
            </a>
            <a href="#contacto" className={secondary}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {tr("contactMe")}
            </a>
          </div>

          <ul className="animate-fade-up mt-8 flex flex-wrap gap-2" style={delay(400)} aria-label={tr("mainTech")}>
            {STACK.map(([name, src]) => (
              <li key={name} className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink">
                <span className="rounded bg-white p-0.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" width={16} height={16} />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up lg:col-span-5" style={delay(240)}>
          <div className="card-lift rounded-xl border border-line bg-surface">
            <div className="flex items-center gap-4 border-b border-line p-5">
              <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brand font-display text-lg font-bold text-brand">
                WC
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{tr("name")} {tr("surname")}</p>
                <p className="font-mono text-xs text-muted">{tr("degree")}</p>
              </div>
            </div>
            <dl className="divide-y divide-line">
              {FICHA.map(({ labelKey, value, valueKey }) => (
                <div key={labelKey} className="grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5">
                  <dt className="text-sm font-semibold text-ink">{tr(labelKey)}</dt>
                  <dd className="text-sm text-muted">{valueKey ? tr(valueKey) : value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3 border-t border-line p-5">
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={secondary}>
                <Github className="h-4 w-4" aria-hidden="true" />
                {tr("github")}
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={secondary}>
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                {tr("linkedin")}
              </a>
            </div>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
          {SERVICES.map(({ id, Icon }) => (
            <li key={id}>
              <a
                href="#proyectos"
                className="flex h-full items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-all duration-200 hover:-translate-y-1 hover:border-brand"
              >
                <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-brand" />
                <span>
                  <span className="block text-sm font-bold text-ink">{tr(`services.${id}.title`)}</span>
                  <span className="block text-xs text-muted">{tr(`services.${id}.text`)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
