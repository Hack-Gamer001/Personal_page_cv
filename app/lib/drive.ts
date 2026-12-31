/**
 * Fetch server-side de certificaciones desde Google Drive.
 * La clave se lee de GOOGLE_API_KEY (server-only) con fallback temporal a
 * NEXT_PUBLIC_GOOGLE_API_KEY para no romper el despliegue actual en Vercel.
 * Si el fetch falla, se devuelve un array vacío y la sección muestra un estado
 * de error estático con enlace a la carpeta (nunca un skeleton en cliente).
 */

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}

export interface DriveCategory {
  id: string;
  name: string;
  files: DriveFile[];
}

// El ID de la carpeta pública no es secreto (se muestra en el propio sitio como
// enlace a Drive). Se usa como respaldo para que las certificaciones funcionen
// aunque la variable de entorno falte en Vercel; NEXT_PUBLIC_DRIVE_FOLDER_ID
// tiene prioridad si está definida.
const FOLDER_ID =
  process.env["NEXT_PUBLIC_DRIVE_FOLDER_ID"] || "1DoR0cgFRpsaf3S7hTnFIh7jFDlymJSks";

function getApiKey(): string | undefined {
  return process.env["GOOGLE_API_KEY"] ?? process.env["NEXT_PUBLIC_GOOGLE_API_KEY"];
}

async function fetchFolderContents(folderId: string, apiKey: string): Promise<DriveFile[]> {
  const url =
    `https://www.googleapis.com/drive/v3/files` +
    `?q=${encodeURIComponent(`'${folderId}' in parents and trashed=false`)}` +
    `&fields=files(id,name,mimeType)` +
    `&key=${encodeURIComponent(apiKey)}` +
    `&pageSize=100`;
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error(`Drive API ${res.status}`);
  const json: unknown = await res.json();
  const data = json as { files?: DriveFile[] };
  return data.files ?? [];
}

export async function getDriveCategories(): Promise<DriveCategory[]> {
  const apiKey = getApiKey();
  if (!apiKey || !FOLDER_ID) {
    // Log diagnóstico intencional: aparece en los logs de build/runtime de Vercel
    // eslint-disable-next-line no-console
    console.warn(
      `[drive] Sin credenciales: GOOGLE_API_KEY/NEXT_PUBLIC_GOOGLE_API_KEY=${apiKey ? "ok" : "FALTA"}, NEXT_PUBLIC_DRIVE_FOLDER_ID=${FOLDER_ID ? "ok" : "FALTA"}. Verifica las variables de entorno en Vercel.`
    );
    return [];
  }

  try {
    const items = await fetchFolderContents(FOLDER_ID, apiKey);
    const folders = items.filter((f) => f.mimeType === "application/vnd.google-apps.folder");
    const rootFiles = items.filter((f) => f.mimeType !== "application/vnd.google-apps.folder");

    const categories: DriveCategory[] = [];

    const subfolderResults = await Promise.all(
      folders.map(async (folder) => {
        const files = await fetchFolderContents(folder.id, apiKey);
        const pdfs = files.filter((f) => f.mimeType !== "application/vnd.google-apps.folder");
        return { id: folder.id, name: folder.name, files: pdfs };
      })
    );

    for (const cat of subfolderResults) {
      if (cat.files.length > 0) categories.push(cat);
    }

    if (rootFiles.length > 0) {
      categories.push({ id: FOLDER_ID, name: "General", files: rootFiles });
    }

    return categories;
  } catch (error) {
    // El log aparece en Vercel (build/runtime) para diagnosticar fallos reales de la API
    // eslint-disable-next-line no-console
    console.error("[drive] Error al cargar certificaciones desde Google Drive:", error);
    return [];
  }
}

export function getDriveFolderUrl(): string {
  return FOLDER_ID ? `https://drive.google.com/drive/folders/${FOLDER_ID}` : "";
}

export function countCertificates(categories: DriveCategory[]): number {
  return categories.reduce((sum, c) => sum + c.files.length, 0);
}