import { PROJECTS, BEHANCE_WORKS, LINKS } from "@/app/lib/content";
import type { GithubRepo } from "@/app/lib/github";

interface ProjectsProps {
  t: (key: string, options?: Record<string, any>) => string;
  repos: GithubRepo[];
}

/** Vista previa oficial de Behance, sin imágenes guardadas en el proyecto. */
function BehancePreview({ url, title }: { url: string; title: string }) {
  // Saca el número de enlaces como behance.net/gallery/123456/nombre
  const id = url.match(/\/gallery\/(\d+)/)?.[1];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-brand"
    >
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
      <span className="block px-4 py-3 text-sm font-medium text-ink group-hover:text-accent">
        {title}
      </span>
    </a>
  );
}

/**
 * Proyectos: registro del proyecto destacado + lista ruled del resto.
 */
export default function Projects({ t, repos }: ProjectsProps) {
  const [featured, ...rest] = PROJECTS;

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">03</p>
          <h2 id="proyectos-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">
            {t("subtitle")}
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Proyecto destacado */}
            {featured && (
              <article className="rounded-lg border border-line bg-surface p-6">
                <p className="font-mono text-xs text-muted">{featured.period}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{featured.title}</h3>
                <ul className="mt-4 space-y-2">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-xs text-muted">{featured.stack.join(" · ")}</p>
                <div className="mt-4 flex gap-4">
                  {featured.github && (
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md text-sm font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                    >
                      {t("viewCode")}
                    </a>
                  )}
                  {featured.live && (
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md text-sm font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                    >
                      {t("viewSite")}
                    </a>
                  )}
                  {!featured.github && !featured.live && (
                    <span className="text-sm text-muted">{t("private")}</span>
                  )}
                </div>
              </article>
            )}

            {/* Resto de proyectos */}
            <ol className="mt-6">
              {rest.map((p) => (
                <li key={p.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <p className="font-mono text-xs text-muted sm:pt-1">{p.period}</p>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{p.title}</h3>
                    <ul className="mt-2 space-y-1.5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
                    <div className="mt-2 flex gap-4">
                      {p.github ? (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md text-sm font-medium text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                        >
                          {t("viewCode")}
                        </a>
                      ) : (
                        <span className="text-sm text-muted">{t("private")}</span>
                      )}
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md text-sm font-medium text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                        >
                          {t("viewSite")}
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* GitHub + Behance */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <h3 className="font-display text-sm font-bold text-ink">{t("github")}</h3>
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md text-xs font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                >
                  {t("viewProfile")}
                </a>
              </div>
              {repos.length > 0 ? (
                <table className="w-full text-left">
                  <caption className="sr-only">Repositorios recientes en GitHub</caption>
                  <thead>
                    <tr className="border-b border-line text-xs text-muted">
                      <th scope="col" className="px-5 py-2 font-medium">Repositorio</th>
                      <th scope="col" className="px-2 py-2 font-medium">Lenguaje</th>
                      <th scope="col" className="px-5 py-2 text-right font-medium">★</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {repos.map((repo) => (
                      <tr key={repo.id}>
                        <td className="max-w-[16rem] px-5 py-3">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block truncate rounded-md text-sm font-medium text-ink transition-colors duration-150 hover:text-brand"
                            title={repo.description ?? repo.name}
                          >
                            {repo.name}
                          </a>
                          {repo.description && (
                            <p className="mt-0.5 truncate text-xs text-muted" title={repo.description}>
                              {repo.description}
                            </p>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-2 py-3 text-xs text-muted">
                          {repo.language ?? "—"}
                        </td>
                        <td className="px-5 py-3 text-right text-xs text-muted">{repo.stargazers_count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="px-5 py-6 text-sm text-muted">
                  No fue posible cargar los repositorios en este momento.{" "}
                  <a
                    href={LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline underline-offset-4 hover:text-ink"
                  >
                    {t("viewProfile")}
                  </a>
                </p>
              )}
            </div>

            <div className="mt-6 rounded-lg border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <h3 className="font-display text-sm font-bold text-ink">{t("behance")}</h3>
                <a
                  href={LINKS.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md text-xs font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
                >
                  {t("viewPortfolio")}
                </a>
              </div>
              <ul className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-1">
                {BEHANCE_WORKS.map((w) => (
                  <li key={w.url}>
                    <BehancePreview url={w.url} title={w.title} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}