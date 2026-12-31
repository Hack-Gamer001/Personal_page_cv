"use client";

import { useEffect, useRef, useState } from "react";
import type { DriveCategory } from "@/app/lib/drive";

type DriveFile = DriveCategory["files"][number];

interface CertificationsProps {
  categories: DriveCategory[];
  total: number;
  folderUrl: string;
}

const cleanName = (name: string) => name.replace(/\.(pdf|png|jpe?g|webp)$/i, "");

function Thumbnail({ id }: { id: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded border border-line bg-raised text-xs text-muted">
        Sin vista
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w200`}
      alt=""
      width={80}
      height={56}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-14 w-20 shrink-0 rounded border border-line bg-raised object-cover"
    />
  );
}

/**
 * Certificaciones desde Google Drive.
 * Miniaturas en lista y botón Ver que abre el certificado en un visor
 * sobre la misma página.
 * Acordeones nativos <details> y visor nativo <dialog>.
 * Si la API falla, estado estático con enlace a la carpeta.
 */
export default function Certifications({ categories, total, folderUrl }: CertificationsProps) {
  const [selected, setSelected] = useState<DriveFile | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  const close = () => dialogRef.current?.close();

  return (
    <section id="certificaciones" aria-labelledby="certificaciones-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">04</p>
          <h2 id="certificaciones-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Certificaciones
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted" role="status">
            {categories.length > 0
              ? `${total} certificado${total !== 1 ? "s" : ""} en ${categories.length} categoría${categories.length !== 1 ? "s" : ""} — cargados desde Google Drive.`
              : "Lista de certificaciones cargada desde Google Drive."}
          </p>
        </header>

        {categories.length > 0 ? (
          <div className="max-w-4xl space-y-2">
            {categories.map((cat) => (
              <details key={cat.id} className="group rounded-lg border border-line bg-surface">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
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
                  <span className="text-xs text-muted">
                    {cat.files.length} archivo{cat.files.length !== 1 ? "s" : ""}
                  </span>
                </summary>

                <ul className="divide-y divide-line border-t border-line p-4">
                  {cat.files.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center gap-3 px-3 py-2 transition-colors duration-150 hover:bg-raised"
                    >
                      <Thumbnail id={file.id} />
                      <span className="min-w-0 flex-1 truncate text-sm text-ink" title={file.name}>
                        {cleanName(file.name)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected(file)}
                        aria-haspopup="dialog"
                        aria-label={`Ver ${cleanName(file.name)}`}
                        className="shrink-0 cursor-pointer rounded-md border border-brand px-3 py-1 text-xs font-semibold text-brand transition-colors duration-150 hover:bg-brand hover:text-surface"
                      >
                        Ver
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl rounded-lg border border-line bg-surface p-6">
            <p className="text-sm text-muted">
              No fue posible cargar las certificaciones en este momento. Verifica que la carpeta
              de Drive sea pública o revisa directamente:
            </p>
            {folderUrl && (
              <a
                href={folderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded-md text-sm font-semibold text-brand underline underline-offset-4 transition-colors duration-150 hover:text-ink"
              >
                Abrir carpeta en Google Drive
              </a>
            )}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={selected ? cleanName(selected.name) : "Vista del certificado"}
        className="m-auto h-[90dvh] w-[95vw] max-w-5xl overflow-hidden rounded-lg border border-line bg-surface p-0 backdrop:bg-black/70"
      >
        {selected && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
              <p className="min-w-0 truncate text-sm font-bold text-ink">{cleanName(selected.name)}</p>
              <button
                type="button"
                onClick={close}
                className="shrink-0 cursor-pointer rounded-md border border-line px-3 py-1 text-xs font-semibold text-ink hover:bg-raised"
              >
                Cerrar
              </button>
            </div>
            <div className="relative flex-1">
              <p className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                Cargando certificado…
              </p>
              <iframe
                key={selected.id}
                src={`https://drive.google.com/file/d/${encodeURIComponent(selected.id)}/preview`}
                title={cleanName(selected.name)}
                className="relative h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}