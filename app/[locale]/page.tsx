import { getTranslations } from "next-intl/server";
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

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  
  // Fetch data server-side
  const [repos, categories] = await Promise.all([
    getGithubRepos(),
    getDriveCategories(),
  ]);
  
  const total = countCertificates(categories);
  const folderUrl = getDriveFolderUrl();

  const tHero = await getTranslations({ locale, namespace: "hero" });
  const tProfile = await getTranslations({ locale, namespace: "profile" });
  const tSkills = await getTranslations({ locale, namespace: "skills" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const tCertifications = await getTranslations({ locale, namespace: "certifications" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  return (
    <Portfolio repos={repos} categories={categories} totalCerts={total} folderUrl={folderUrl}>
      <>
        <Hero t={tHero} />
        <About t={tProfile} />
        <Skills t={tSkills} />
        <Projects t={tProjects} repos={repos} />
        <Certifications t={tCertifications} categories={categories} total={total} folderUrl={folderUrl} />
        <Contact t={tContact} />
      </>
    </Portfolio>
  );
}
