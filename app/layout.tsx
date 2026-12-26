import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

/**
 * Metadatos SEO completos para mejor indexación y compartición
 */
export const metadata: Metadata = {
  title: {
    default: "Wilbert Cárdenas — Portafolio",
    template: `%s | Wilbert Cárdenas`,
  },
  description: "Systems Engineer especializado en DevOps, infraestructura Linux, IA aplicada y desarrollo full stack. Portafolio profesional con proyectos destacados.",
  keywords: [
    "portafolio",
    "ingeniero de sistemas",
    "devops",
    "inteligencia artificial",
    "full stack developer",
    "cusco peru",
    "proxmox",
    "docker",
    "yolo",
    "next.js",
  ],
  authors: [
    { name: "Wilbert Junior Cárdenas Alejo", url: "https://github.com/Hack-Gamer001" },
  ],
  creator: "Wilbert Junior Cárdenas Alejo",
  publisher: "Wilbert Cárdenas",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  metadataBase: new URL("https://personal-page-cv.vercel.app"),
  openGraph: {
    title: "Wilbert Cárdenas — Portafolio Profesional",
    description: "Systems Engineer · DevOps · Applied AI · Full Stack · Cusco, Perú",
    url: "https://personal-page-cv.vercel.app",
    siteName: "Portafolio de Wilbert Cárdenas",
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: "/favicon.ico",
        width: 512,
        height: 512,
        alt: "Logo del portafolio de Wilbert Cárdenas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wilbert Cárdenas — Portafolio",
    description: "Systems Engineer · DevOps · Applied AI · Full Stack",
    creator: "@Hack-Gamer001",
    images: ["/favicon.ico"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0ea5e9",
  colorScheme: "dark",
};

const geistClasses = `${geistSans.variable} ${geistMono.variable}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html 
      lang="es" 
      className={geistClasses}
      suppressHydrationWarning
    >
      <head />
      <body 
        className="min-h-screen w-full antialiased bg-gray-950 text-white"
        style={{ fontVariant: "normal" }}
      >
        {children}
      </body>
    </html>
  );
}
