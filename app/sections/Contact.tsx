import { Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, CHANNELS, LINKS } from "@/app/lib/content";

interface ContactProps {
  t: (key: string) => string;
}

/**
 * Contacto: hoja de canales ruled con valores reales.
 * Botones animados para cada canal sin grid de tarjetas, sin emojis-icono.
 */
export default function Contact({ t }: ContactProps) {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">05</p>
          <h2 id="contacto-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t("title")}
          </h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-prose text-base leading-relaxed text-muted">
              {t("availability")}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-status">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-status" />
              {t("status")}
            </p>

            <div className="mt-6 space-y-3">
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
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-raised hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t("channels.github")}
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-raised hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                {t("channels.linkedin")}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-raised hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t("channels.email")}
              </a>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-raised hover:text-accent"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2-2M5 13a2 2 0 012-2h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4z"
                  />
                </svg>
                {t("channels.whatsapp")}
              </a>
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:bg-raised hover:text-accent"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5m0 0h6m-6 4h6m2-6v6m6-2a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                {t("channels.discord")}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <dl className="overflow-hidden rounded-lg border border-line bg-surface">
              {CHANNELS.map((c) => (
                <div
                  key={c.label}
                  className="grid grid-cols-[7rem_1fr] items-center gap-4 border-b border-line px-5 py-4 last:border-b-0"
                >
                  <dt className="text-sm font-semibold text-ink">{c.label}</dt>
                  <dd>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="rounded-md text-sm text-brand underline underline-offset-4 transition-all duration-200 hover:bg-raised hover:text-ink"
                    >
                      {c.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
