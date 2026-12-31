// Este archivo es necesario para que Next.js lo trate como el layout raíz.
// El re-dirección se maneja en middleware.ts, no aquí.
import "@/app/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

export const metadata = {
  title: "Wilbert Cárdenas - Portfolio",
  description: "System Engineer | DevOps | AI | Full Stack",
};
