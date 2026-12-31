import { getGithubRepos } from "@/app/lib/github";
import {
  getDriveCategories,
  countCertificates,
  getDriveFolderUrl,
} from "@/app/lib/drive";
import Portfolio from "@/components/Portfolio";

/**
 * Página principal (server component):
 * obtiene datos de GitHub y Google Drive en el servidor con revalidate,
 * y los pasa al shell de pestañas (único componente cliente del sitio).
 */
export const revalidate = 3600;

export default async function Page() {
  const [repos, categories] = await Promise.all([
    getGithubRepos(),
    getDriveCategories(),
  ]);

  const total = countCertificates(categories);
  const folderUrl = getDriveFolderUrl();

  return (
    <Portfolio
      repos={repos}
      categories={categories}
      totalCerts={total}
      folderUrl={folderUrl}
    />
  );
}