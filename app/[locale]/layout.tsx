import { Space_Grotesk, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Wilbert Junior Cárdenas Alejo",
  jobTitle: "Systems Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cusco",
    addressCountry: "PE",
  },
  url: "https://personal-page-cv.vercel.app",
  sameAs: [
    "https://github.com/Hack-Gamer001",
    "https://www.linkedin.com/in/wilbert-j001/",
    "https://www.behance.net/djmixwtffa20cb",
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!(locales as readonly string[]).includes(locale)) {
    notFound();
  }
  
  setRequestLocale(locale);
  // locale EXPLÍCITO: sin él, el cache() de React comparte la configuración
  // entre páginas durante el SSG y Vercel resolvía todos los idiomas como "es"
  // (la primera página generada, es, "envenenaba" la caché).
  const messages = await getMessages({ locale });
  // Cargar both namespaces: "common" para salto-al-contenido, "hero" para títulos
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tHero = await getTranslations({ locale, namespace: "hero" });

  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        {/* Open Graph & Twitter Cards - colores anti-slop: sin morado/índigo/violeta */}
        {/* Usamos tHero para hero.title/description que están en namespace "hero" */}
        <meta property="og:title" content={tHero("titulo") || "Wilbert Cárdenas - Portfolio"} />
        <meta property="og:description" content={tHero("descripcion") || "System Engineer | DevOps | AI | Full Stack"} />
        <meta property="og:url" content="https://personal-page-cv.vercel.app" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={locale} />
        <meta property="og:image" content="https://personal-page-cv.vercel.app/opengraph-image" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={tHero("titulo") || "Wilbert Cárdenas - Portfolio"} />
        <meta name="twitter:description" content={tHero("descripcion") || "System Engineer | DevOps | AI | Full Stack"} />
        {/* Skip-link from common namespace */}
        <meta name="next-size-adjust" content="" />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a href="#contenido" className="skip-link">
          {tCommon("saltarContenido")}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}