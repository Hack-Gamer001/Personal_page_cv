import Hero from "@/app/sections/Hero";
import About from "@/app/sections/About";
import Skills from "@/app/sections/Skills";
import Projects from "@/app/sections/Projects";
import Certifications from "@/app/sections/Certifications";
import Contact from "@/app/sections/Contact";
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
    <Portfolio repos={repos} categories={categories} totalCerts={total} folderUrl={folderUrl}>
      <>
        <Hero />
        <About />
        <Skills />
        <Projects repos={repos} />
        <Certifications categories={categories} total={total} folderUrl={folderUrl} />
        <Contact />
      </>
    </Portfolio>
  );
}
