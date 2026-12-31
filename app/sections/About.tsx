import { EDUCATION, EXPERIENCE, METRICS } from "@/app/lib/content";

interface AboutProps {
  t: (key: string, options?: Record<string, any>) => string;
}

/**
 * Perfil: prosa breve + formación + registro de experiencia (lista ruled,
 * no grid de tarjetas). Métricas reales del CV con fuente declarada.
 */
export default function About({ t }: AboutProps) {
  return (
    <section id="perfil" aria-labelledby="perfil-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">01</p>
          <h2 id="perfil-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t("title")}
          </h2>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Prosa senior-like */}
          <div className="lg:col-span-7 md:col-span-6">
            <div className="max-w-prose space-y-4 text-base leading-relaxed text-muted">
              <p>
                Ingeniero de Sistemas senior con más de 6 años diseñando e implementando
                infraestructura crítica, pipelines de IA generativa y aplicaciones full stack
                escalables. Experto en arquitecturas de virtualización con Proxmox VE,
                orquestación contenerizada (Docker, Kubernetes) y visión computacional con
                modelos locales (YOLO, Qwen2.5-VL). Integro experiencia técnica con diseño
                gráfico y modelado 3D para crear soluciones completas desde la capa de red
                hasta la interfaz de usuario y entornos inmersivos con Meta Quest 3.
              </p>
              <p>
                He construido y mantenido 10+ sistemas de gestión y e-commerce con Java,
                Laravel, React y PostgreSQL para clientes locales, y desarrollado 3+ aplicaciones
                Android nativas con Kotlin. Mis arquitecturas MVC en 5+ lenguajes (Java, PHP,
                Python, C#, JavaScript) están orientadas a mantenimiento a largo plazo. He
                optimizado pipelines de procesamiento de 27,000+ imágenes con Qwen2.5-VL-7B
                y reducido en 40% la carga manual en 8 procesos DTI mediante automatización
                con n8n y Google Apps Script.
              </p>
              <p>
                Combino rigor técnico con diseño gráfico y motion graphics, trabajando con
                After Effects, Premiere Pro y Figma. Modelado 3D en Blender optimizado para
                Meta Quest 3 complementa mi enfoque de crear soluciones integrales que unen
                tecnología, diseño y experiencia de usuario.
              </p>
            </div>
          </div>

          {/* Formación */}
          <div className="lg:col-span-5 md:col-span-6 mt-8 md:mt-0 rounded-lg border border-line bg-surface p-5">
            <h3 className="font-display text-base font-bold text-ink mb-4">{t("education")}</h3>
            <p className="mt-2 text-sm font-medium text-ink">
              {EDUCATION.degree} — {EDUCATION.org}
            </p>
            <p className="text-sm text-muted">{EDUCATION.period}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {EDUCATION.thesis}
            </p>
          </div>
        </div>

        {/* Métricas reales + experiencia */}
        <div className="grid gap-6 lg:grid-cols-12 mt-8">
          <div className="lg:col-span-7">
            <ul className="mb-6 grid grid-cols-2 gap-2 overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
              {METRICS.map((m, i) => (
                <li
                  key={m.label}
                  className="border rounded-lg bg-surface p-4 text-center transition-colors duration-200 hover:bg-raised"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <p className={`font-display text-2xl font-bold ${
                    i === 0 ? "text-brand" : i === 1 ? "text-accent" : i === 2 ? "text-gold" : "text-status"
                  }`}>
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted" title={m.source}>
                    {m.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 mt-8 lg:mt-0">
            <h3 className="font-display text-base font-bold text-ink mb-4">{t("experience")}</h3>
            <ol className="space-y-3">
              {EXPERIENCE.map((exp) => (
                <li key={exp.period} className="border-t border-line py-4 px-2 last:pb-0">
                  <p className="font-mono text-xs text-muted">{exp.period}</p>
                  <div className="grid grid-cols-[9rem_1fr] gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{exp.role}</h4>
                      <p className="text-sm text-muted">{exp.org}</p>
                    </div>
                    <ul className="text-sm leading-relaxed text-muted">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-1">
                          <span aria-hidden="true" className="mt-0.5 h-0.5 w-0.5 rounded-full bg-brand" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
