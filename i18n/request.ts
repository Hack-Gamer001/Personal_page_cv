import { getRequestConfig } from "next-intl/server";
import { locales } from "../i18n";

/**
 * Configuración de mensajes por petición.
 *
 * IMPORTANTE: el parámetro `locale` de getRequestConfig es un override
 * explícito (normalmente viene vacío). El locale real de la petición
 * llega por `requestLocale` (header del middleware o setRequestLocale
 * del layout). Usar `locale` aquí hacía que TODO cayera en español.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const resolved = await requestLocale;
  const safeLocale =
    typeof resolved === "string" && (locales as readonly string[]).includes(resolved)
      ? resolved
      : "es";

  const messages = (await import(`./messages/${safeLocale}.json`)) as {
    default: Record<string, unknown>;
  };

  return {
    locale: safeLocale,
    messages: messages.default,
  };
});