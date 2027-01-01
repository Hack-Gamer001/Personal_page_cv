import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./i18n";

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always",
});

// Exclude PDF files from middleware to serve them directly
export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*|/cv/|/favicon\\.ico).*)",
  ],
};
