import { Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, LINKS } from "@/app/lib/content";

interface HeroProps {
  t: (key: string) => string;
}

/**
 * Inicio: identidad + panel "ficha" con revelado escalonado.
 * Fondo con orbes de luz sutiles y acentos de color (azul → cian).
 */
export default function Hero({ t }: HeroProps) {
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="relative overflow-hidden">
      {/* Orbes de luz de fondo (decorativos, sutiles) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/15 blur-3xl animate-float" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-gold/5 blur-3xl animate-float" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:py-28">
        {/* Columna de identidad */}
        <div className="lg:col-span-7">
          <p className="animate-fade-up mb-4 flex items-center gap-2 text-sm font-medium text-muted">
            <span aria-hidden="true" className="status-dot inline-block h-2 w-2 rounded-full bg-status" />
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1
            id="hero-titulo"
            className="animate-fade-up font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.875rem]"
            style={{ animationDelay: "80ms" }}
          >
            Wilbert Junior
            <br />
            <span className="text-gradient">Cárdenas Alejo</span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {PROFILE.summary}
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href={LINKS.cv}
              download
              className="btn-glow inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t("downloadCV")}
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              {t("github")}
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              {t("linkedin")}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t("email")}
            </a>
          </div>
        </div>

        {/* Panel ficha — etiqueta de rack / registro personal */}
        <div className="lg:col-span-5">
          <div className="card-lift rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="font-mono text-xs text-muted">FICHA · REGISTRO PERSONAL</p>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
            </div>
            <dl className="divide-y divide-line">
              <div className="ficha-row grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5" style={{ animationDelay: "300ms" }}>
                <dt className="text-sm font-semibold text-ink">Ubicación</dt>
                <dd className="text-sm text-muted">{PROFILE.location}</dd>
              </div>
              <div className="ficha-row grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5" style={{ animationDelay: "380ms" }}>
                <dt className="text-sm font-semibold text-ink">Formación</dt>
                <dd className="text-sm text-muted">Ingeniería de Sistemas — UAC, 2021–2026</dd>
              </div>
              <div className="ficha-row grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5" style={{ animationDelay: "460ms" }}>
                <dt className="text-sm font-semibold text-ink">Enfoque</dt>
                <dd className="text-sm text-muted">Infraestructura · IA aplicada · Full stack</dd>
              </div>
              <div className="ficha-row grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5" style={{ animationDelay: "540ms" }}>
                <dt className="text-sm font-semibold text-ink">Estado</dt>
                <dd className="flex items-center gap-2 text-sm font-medium text-status">
                  <span aria-hidden="true" className="status-dot h-2 w-2 rounded-full bg-status" />
                  Disponible
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
