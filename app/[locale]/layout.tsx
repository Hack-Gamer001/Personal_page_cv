import { Space_Grotesk, Inter } from "next/font/google";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${inter.variable}`}>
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
