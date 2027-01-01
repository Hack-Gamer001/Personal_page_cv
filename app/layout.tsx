// Este archivo es necesario para que Next.js lo trate como el layout raíz.
// El re-dirección se maneja en middleware.ts, no aquí.
import "@/app/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              // Escuchar cambios de idioma desde LanguageSelector
              window.addEventListener('localeChanged', function(e) {
                // Recargar la página para que el layout de next-intl maneje el nuevo locale
                window.location.reload();
              });
              
              // También inicializar locale desde localStorage en el lado del cliente
              if (typeof window !== 'undefined' && !localStorage.getItem('locale')) {
                // Detectar idioma del navegador
                const browserLocale = navigator.language.split('-')[0];
                const supportedLocales = ['es', 'en', 'pt', 'de', 'it', 'ru', 'zh', 'ja'];
                if (supportedLocales.includes(browserLocale)) {
                  localStorage.setItem('locale', browserLocale);
                } else {
                  localStorage.setItem('locale', 'es');
                }
              }
            })();
          `,
        }}
      />
    </>
  );
}

export const metadata = {
  title: "Wilbert Cárdenas - Portfolio",
  description: "System Engineer | DevOps | AI | Full Stack",
};

// Force new chunk hashes: cache bust for WhatsApp handle
