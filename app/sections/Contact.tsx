"use client";

import { useTranslations, useLocale } from "next-intl";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, CHANNELS, LINKS } from "@/app/lib/content";

/** Contacto: botones animados por canal y lista de canales. */

const baseButton =
  "group relative flex items-center gap-3 overflow-hidden rounded-lg px-5 py-3 text-sm font-semibold " +
  "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-95 " +
  "motion-reduce:transform-none motion-reduce:transition-none";

const outlineButton = `${baseButton} border border-line bg-surface text-ink hover:border-brand hover:bg-raised`;

const iconMotion =
  "h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12 " +
  "motion-reduce:transform-none motion-reduce:transition-none";

function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
    />
  );
}

function BrandIcon({ slug, color }: { slug: string; color: string }) {
  return (
    // Usar next/image o reemplazar con un SVG si es posible
    // <img> es necesario aquí porque cargamos iconos de dominios externos
    <img 
      src={`https://cdn.simpleicons.org/${slug}/${color}`} 
      alt="" 
      width={20} 
      height={20} 
      className={iconMotion}
      loading="lazy"
    />
  );
}

// Las marcas no se traducen; solo "Correo" usa una clave de i18n
const SOCIALS = [
  { label: "GitHub", href: LINKS.github, icon: <Github className={iconMotion} aria-hidden="true" /> },
  { label: "LinkedIn", href: LINKS.linkedin, icon: <Linkedin className={iconMotion} aria-hidden="true" /> },
  { labelKey: "email", href: `mailto:${PROFILE.email}`, icon: <Mail className={iconMotion} aria-hidden="true" /> },
  { label: "WhatsApp", href: LINKS.whatsapp, icon: <BrandIcon slug="whatsapp" color="25D366" /> },
  { label: "Discord", href: LINKS.discord, icon: <BrandIcon slug="discord" color="5865F2" /> },
];

const externalProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

// Textos con fallback al español original (diseño idéntico)
const TEXTS: Record<string, string> = {
  sectionTitle: "Contacto",
  availability: "Disponible para empleo y proyectos freelance",
  cvDownload: "Descargar CV",
  respond: "Respondo por correo o WhatsApp; para oportunidades formales, LinkedIn.",
  availableNow: "Disponible ahora",
  email: "Correo",
};

// Mapeo de locale a archivo PDF
const CV_FILES: Record<string, string> = {
  es: "CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf",
  en: "CV_Wilbert_Cardenas_DevOps_AI_IT_en.pdf",
  pt: "CV_Wilbert_Cardenas_DevOps_AI_IT_pt.pdf",
  de: "CV_Wilbert_Cardenas_DevOps_AI_IT_de.pdf",
  it: "CV_Wilbert_Cardenas_DevOps_AI_IT_it.pdf",
  ru: "CV_Wilbert_Cardenas_DevOps_AI_IT_ru.pdf",
  zh: "CV_Wilbert_Cardenas_DevOps_AI_IT_zh.pdf",
  ja: "CV_Wilbert_Cardenas_DevOps_AI_IT_ja.pdf",
};

export default function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  
  // URL directa al PDF del idioma actual en public/cv/
  const cvUrl = CV_FILES[locale] || "/cv/CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf";
  
  const tr = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
  
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">05</p>
          <h2 id="contacto-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {tr("sectionTitle")}
          </h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-prose text-base leading-relaxed text-muted">
              {tr("availability")} {tr("respond")}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-status">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
              </span>
              {tr("availableNow")}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href={cvUrl} download={CV_FILES[locale] || "CV.pdf"} className={`${baseButton} btn-glow justify-center text-white sm:col-span-2`}>
                <Download className="h-5 w-5 group-hover:animate-bounce motion-reduce:animate-none" aria-hidden="true" />
                {tr("cvDownload")}
                <Shine />
              </a>

              {SOCIALS.map((s) => (
                <a key={s.href} href={s.href} {...externalProps(s.href)} className={outlineButton}>
                  {s.icon}
                  {"label" in s ? s.label : tr(s.labelKey)}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                  <Shine />
                </a>
              ))}
            </div>
          </div>

          <ul className="space-y-3 lg:col-span-7">
            {CHANNELS.map((c) => (
              <li key={c.href}>
                <a href={c.href} {...externalProps(c.href)} className={outlineButton}>
                  <span className="w-24 shrink-0">{c.label === "Correo" ? tr("email") : c.label}</span>
                  <span className="min-w-0 flex-1 break-all font-normal text-brand">{c.value}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                  <Shine />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}