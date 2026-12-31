"use client";

import { useTranslations } from "next-intl";
import {
  ArrowRight, Brain, Briefcase, CheckCircle2, Code2, GraduationCap,
  Palette, Server, ShieldCheck, Smartphone,
} from "lucide-react";
import { EDUCATION, EXPERIENCE, METRICS } from "@/app/lib/content";

/** Perfil: presentación, métricas, experiencia, formación, especialidades y logros. */

const AREAS = [
  {
    title: "Desarrollo full stack",
    Icon: Code2,
    text: "Aplicaciones web y sistemas de gestión, desde la base de datos hasta la interfaz.",
    tools: ["Java", "Laravel", "React", "Next.js", "PostgreSQL"],
  },
  {
    title: "Infraestructura y DevOps",
    Icon: Server,
    text: "Virtualización, servicios de red, contenedores y automatización de procesos.",
    tools: ["Proxmox VE", "Docker", "Linux", "n8n"],
  },
  {
    title: "Aplicaciones móviles",
    Icon: Smartphone,
    text: "Aplicaciones Android con geolocalización y conexión a datos.",
    tools: ["Kotlin", "Java", "Android Studio", "GPS y mapas"],
  },
  {
    title: "IA y visión computacional",
    Icon: Brain,
    text: "Detección y clasificación de imágenes con modelos ejecutados de forma local.",
    tools: ["Python", "YOLO", "Qwen2.5-VL", "OpenCV"],
  },
  {
    title: "Ciberseguridad",
    Icon: ShieldCheck,
    text: "Análisis de redes y pruebas de seguridad en entornos autorizados y de laboratorio.",
    tools: ["Nmap", "Wireshark", "Burp Suite", "Parrot OS"],
  },
  {
    title: "Diseño gráfico y 3D",
    Icon: Palette,
    text: "Identidad visual, motion graphics, modelado y entornos inmersivos.",
    tools: ["Figma", "After Effects", "Premiere Pro", "Blender", "Meta Quest 3"],
  },
];

const ACHIEVEMENTS = [
  "Desarrollo de sistemas de gestión y comercio electrónico para clientes locales.",
  "Creación de aplicaciones Android nativas con Kotlin y Java.",
  "Procesamiento de más de 27,000 imágenes con Qwen2.5-VL-7B.",
  "Reducción del 40% de la carga manual en 8 procesos de la DTI mediante automatización.",
];

const METRIC_COLORS = ["text-brand", "text-accent", "text-gold", "text-status"];

const card =
  "rounded-xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 " +
  "hover:border-brand hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none";

const subtitle = "flex items-center gap-2 font-display text-base font-bold text-ink";

// Textos con fallback al español original (diseño idéntico)
const TEXTS: Record<string, string> = {
  sectionTitle: "Perfil profesional",
  heroTitle: "Bachiller en Ingeniería de Sistemas: software, infraestructura e IA.",
  heroP1: "Empecé a crear con tecnología a los 15 años, con pequeños trabajos por mi cuenta. Desde entonces he ido sumando herramientas y experiencia, y llevo más de 6 años desarrollando proyectos y servicios, a lo que se añaden mis prácticas preprofesionales en la DTI de la UAC.",
  heroP2: "Desarrollo páginas web, dashboards, aplicaciones móviles y sistemas de gestión, y configuro la infraestructura donde funcionan: máquinas virtuales, contenedores y servicios de red. También automatizo procesos, aplico inteligencia artificial a imágenes y sigo formándome en ciberseguridad.",
  heroP3: "Complemento la parte técnica con diseño gráfico y modelado 3D, para que cada solución funcione bien y también se vea bien. Estoy disponible para oportunidades laborales y proyectos freelance.",
  viewProjects: "Ver proyectos",
  contactMe: "Contactarme",
  experience: "Experiencia",
  education: "Formación",
  specialties: "Especialidades",
  achievements: "Logros destacados",
};

export default function About() {
  const t = useTranslations("profile");
  const tr = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
  
  return (
    <section id="perfil" aria-labelledby="perfil-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">01</p>
          <h2 id="perfil-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {tr("sectionTitle")}
          </h2>
        </header>

        <div className="max-w-3xl">
          <p className="font-display text-xl font-bold leading-snug text-ink sm:text-3xl">
            {tr("heroTitle")}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {tr("heroP1")}
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {tr("heroP2")}
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {tr("heroP3")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-surface transition-opacity hover:opacity-90"
            >
              {tr("viewProjects")}
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand hover:bg-raised"
            >
              {tr("contactMe")}
            </a>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {METRICS.map((m, i) => (
            <li key={m.label} className="rounded-xl border border-line bg-surface p-5 text-center">
              <p className={`font-display text-3xl font-bold ${METRIC_COLORS[i % METRIC_COLORS.length]}`}>
                {m.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted" title={m.source}>
                {m.label}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className={`${subtitle} mb-6`}>
              <Briefcase aria-hidden="true" className="h-5 w-5 text-brand" />
              {tr("experience")}
            </h3>
            <ol className="ml-2 space-y-8 border-l border-line">
              {EXPERIENCE.map((exp) => (
                <li key={`${exp.period}-${exp.role}`} className="relative pl-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-brand bg-surface"
                  />
                  <p className="font-mono text-xs text-muted">{exp.period}</p>
                  <h4 className="mt-1 text-base font-semibold text-ink">{exp.role}</h4>
                  <p className="text-sm font-medium text-brand">{exp.org}</p>
                  <ul className="mt-3 space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="self-start rounded-xl border border-line bg-surface p-5 lg:col-span-4">
            <h3 className={subtitle}>
              <GraduationCap aria-hidden="true" className="h-5 w-5 text-brand" />
              {tr("education")}
            </h3>
            <p className="mt-4 text-sm font-semibold text-ink">{EDUCATION.degree}</p>
            <p className="text-sm text-muted">{EDUCATION.org}</p>
            <p className="mt-1 font-mono text-xs text-muted">{EDUCATION.period}</p>
            <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">
              {EDUCATION.thesis}
            </p>
          </div>
        </div>

        <h3 className={`${subtitle} mb-4 mt-12`}>{tr("specialties")}</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ title, Icon, text, tools }) => (
            <li key={title} className={`${card} flex flex-col`}>
              <span className="inline-flex self-start rounded-lg border border-line bg-raised p-2 text-brand">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h4 className="mt-3 text-sm font-bold text-ink">{title}</h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {tools.map((t) => (
                  <li key={t} className="rounded-md border border-line bg-raised px-2 py-1 text-xs text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-xl border border-line bg-surface p-5">
          <h3 className={subtitle}>{tr("achievements")}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {ACHIEVEMENTS.map((a) => (
              <li key={a} className="flex gap-2 text-sm leading-relaxed text-muted">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-status" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
