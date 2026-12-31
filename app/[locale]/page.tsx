import Portfolio from "@/components/Portfolio";
import { getGithubRepos } from "@/app/lib/github";
import { getDriveCategories, getDriveFolderUrl, countCertificates } from "@/app/lib/drive";
import { locales } from "@/i18n";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page() {
  // Fetch data server-side
  const [repos, categories] = await Promise.all([
    getGithubRepos(),
    getDriveCategories(),
  ]);
  
  const total = countCertificates(categories);
  const folderUrl = getDriveFolderUrl();

  return (
    <Portfolio repos={repos} categories={categories} totalCerts={total} folderUrl={folderUrl} />
  );
}
