import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./i18n";

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always",
});

// Exclude static files from middleware to serve them directly
// This includes PDF files, images, fonts, and any other static assets
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|cv/).*)",
  ],
};