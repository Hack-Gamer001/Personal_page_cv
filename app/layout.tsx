import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Wilbert Cárdenas — Ingeniero de Sistemas · DevOps · IA aplicada",
    template: "%s | Wilbert Cárdenas",
  },
  description:
    "Ingeniero de Sistemas en Cusco, Perú. Infraestructura Linux y virtualización (Proxmox VE, Docker), IA aplicada (YOLO, LLMs locales) y desarrollo full stack. Portafolio con proyectos y certificaciones verificables.",
  authors: [{ name: "Wilbert Junior Cárdenas Alejo", url: "https://github.com/Hack-Gamer001" }],
  creator: "Wilbert Junior Cárdenas Alejo",
  publisher: "Wilbert Cárdenas",
  formatDetection: { telephone: false, email: false, address: false },
  metadataBase: new URL("https://personal-page-cv.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Wilbert Cárdenas — Ingeniero de Sistemas · DevOps · IA aplicada",
    description:
      "Infraestructura Linux, virtualización, IA aplicada y desarrollo full stack. Cusco, Perú.",
    url: "https://personal-page-cv.vercel.app",
    siteName: "Portafolio de Wilbert Cárdenas",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Wilbert Cárdenas — Ingeniero de Sistemas · DevOps · IA aplicada",
    description:
      "Infraestructura Linux, virtualización, IA aplicada y desarrollo full stack. Cusco, Perú.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
  colorScheme: "dark",
};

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bricolage.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}