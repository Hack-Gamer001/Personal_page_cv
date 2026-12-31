"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { DriveCategory } from "@/app/lib/drive";

type DriveFile = DriveCategory["files"][number];

interface CertificationsProps {
  categories: DriveCategory[];
  total: number;
  folderUrl: string;
}

const cleanName = (name: string) => name.replace(/\.(pdf|png|jpe?g|webp)$/i, "");

function Thumbnail({ id, noPreview }: { id: string; noPreview: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded border border-line bg-raised text-xs text-muted">
        {noPreview}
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

// Respaldo en español si faltara una clave (los reales viven en i18n/messages)
const TEXTS: Record<string, string> = {
  certifications: "Certificaciones",
  loadedFromDrive: "cargados desde Google Drive.",
  loadFailed: "No fue posible cargar las certificaciones en este momento.",
  noPreview: "Sin vista",
  view: "Ver",
  close: "Cerrar",
  loading: "Cargando certificado…",
  checkFolder:
    "No fue posible cargar las certificaciones en este momento. Verifica que la carpeta de Drive sea pública o revisa directamente:",
  openFolder: "Abrir carpeta en Google Drive",
  viewCertAria: "Vista del certificado",
  statusLine: "certificados cargados desde Google Drive.",
  fileCount: "archivos",
  viewFileAria: "Ver",
};

/** Certificaciones desde Google Drive con miniaturas y visor en la misma página. */
export default function Certifications({ categories, total, folderUrl }: CertificationsProps) {
  const t = useTranslations("certifications");
  const tr = (key: string, values?: Record<string, string | number>) => {
    try {
      return values ? t(key, values) : t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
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
            {tr("certifications")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted" role="status">
            {categories.length > 0
              ? tr("statusLine", { total, cats: categories.length })
              : tr("loadFailed")}
          </p>
        </header>

        {categories.length > 0 ? (
          <div className="max-w-4xl space-y-2">
            {categories.map((cat) => (
              <details key={cat.id} className="rounded-lg border border-line bg-surface">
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
                      <circle cx="12" cy="8" r="6" />
                      <path d="M9 13.5L7 22l5-3 5 3-2-8.5" />
                    </svg>
                    <span className="font-display text-sm font-bold text-ink">{cat.name}</span>
                  </span>
                  <span className="text-xs text-muted">
                    {tr("fileCount", { count: cat.files.length })}
                  </span>
                </summary>

                <ul className="divide-y divide-line border-t border-line p-4">
                  {cat.files.map((file) => (
                    <li key={file.id} className="flex items-center gap-3 px-3 py-2 transition-colors hover:bg-raised">
                      <Thumbnail id={file.id} noPreview={tr("noPreview")} />
                      <span className="min-w-0 flex-1 truncate text-sm text-ink" title={file.name}>
                        {cleanName(file.name)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected(file)}
                        aria-haspopup="dialog"
                        aria-label={tr("viewFileAria", { name: cleanName(file.name) })}
                        className="shrink-0 cursor-pointer rounded-md border border-brand px-3 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-surface"
                      >
                        {tr("view")}
                      </button>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl rounded-lg border border-line bg-surface p-6">
            <p className="text-sm text-muted">{tr("checkFolder")}</p>
            {folderUrl && (
              <a
                href={folderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded-md text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
              >
                {tr("openFolder")}
              </a>
            )}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={selected ? cleanName(selected.name) : tr("viewCertAria")}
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
                {tr("close")}
              </button>
            </div>
            <div className="relative flex-1">
              <p className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                {tr("loading")}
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