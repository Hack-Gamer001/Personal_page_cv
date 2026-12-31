import type { DriveCategory } from "@/app/lib/drive";

interface CertificationsProps {
  t: (key: string, options?: Record<string, any>) => string;
  categories: DriveCategory[];
  total: number;
  folderUrl: string;
}

/**
 * Certificaciones desde Google Drive.
 * Miniaturas en lista con vista previa y botón Ver.
 * Acordeones nativos <details> (cero JS, teclado y AT de origen).
 */
export default function Certifications({ t, categories, total, folderUrl }: CertificationsProps) {
  return (
    <section id="certificaciones" aria-labelledby="certificaciones-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">04</p>
          <h2 id="certificaciones-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted" role="status">
            {categories.length > 0
              ? t("subtitle", { count: total, categories: categories.length })
              : "Lista de certificaciones cargada desde Google Drive."}
          </p>
        </header>

        {categories.length > 0 ? (
          <div className="max-w-4xl space-y-2">
            {categories.map((cat) => (
              <details key={cat.id} className="group rounded-lg border border-line bg-surface">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden [&_span]:font-medium [&_span]:text-ink">
                  <span className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <path d="M9 20v-4" />
                      <path d="M15 20v-4" />
                      <path d="M9 4h6" />
                      <path d="M15 4h6" />
                    </svg>
                    <span className="font-display text-sm font-bold text-ink">{cat.name}</span>
                  </span>
                  <span className="text-xs text-muted transition-transform duration-150 group-open:rotate-180">
                    {cat.files.length} archivo{cat.files.length !== 1 ? "s" : ""}
                  </span>
                </summary>
                <ul className="p-4 border-t border-line divide-y divide-line">
                  {cat.files.map((file) => (
                    <li key={file.id} className="border-b border-line last:border-b-0 px-3 py-2 flex items-center gap-3 transition-colors duration-150 hover:bg-raised">
                      <span className="flex-1 truncate text-sm text-ink" title={file.name}>
                        {file.name}
                      </span>
                      <span className="text-xs font-semibold text-brand">{t("view")}</span>
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      >
                        <path d="M5 3h14l-7 9-7-9z" />
                      </svg>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl rounded-lg border border-line bg-surface p-6">
            <p className="text-sm text-muted">
              {t("fallback")}
            </p>
            {folderUrl && (
              <a
                href={folderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded-md text-sm font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                {t("openDrive")}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
