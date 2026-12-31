import { getRequestConfig } from "next-intl/server";
import { locales } from "../i18n";

export default getRequestConfig(async ({ locale }) => {
  const safeLocale = typeof locale === "string" && (locales as readonly string[]).includes(locale)
    ? locale
    : "es";
  const messages = (await import(`../messages/${safeLocale}.json`)) as { default: Record<string, unknown> };
  return {
    locale: safeLocale,
    messages: messages.default,
  };
});
