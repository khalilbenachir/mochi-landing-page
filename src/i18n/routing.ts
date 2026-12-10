import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "de", "es", "pt-BR", "pt-PT"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type AppLocale = (typeof routing.locales)[number];

type LocaleMeta = {
  /** Endonym: the language's name written in that language. */
  name: string;
  /** Compact code shown on the switcher trigger. */
  short: string;
  /** Open Graph locale (language_TERRITORY). */
  ogLocale: string;
  /** Currency used for the free offer in structured data. */
  currency: string;
};

export const LOCALE_META = {
  en: { name: "English", short: "EN", ogLocale: "en_US", currency: "USD" },
  fr: { name: "Français", short: "FR", ogLocale: "fr_FR", currency: "EUR" },
  de: { name: "Deutsch", short: "DE", ogLocale: "de_DE", currency: "EUR" },
  es: { name: "Español", short: "ES", ogLocale: "es_ES", currency: "EUR" },
  "pt-BR": { name: "Português (Brasil)", short: "PT", ogLocale: "pt_BR", currency: "BRL" },
  "pt-PT": { name: "Português (Portugal)", short: "PT", ogLocale: "pt_PT", currency: "EUR" },
} as const satisfies Record<AppLocale, LocaleMeta>;

export function localePath(locale: AppLocale) {
  return locale === routing.defaultLocale ? "/" : `/${locale}`;
}

/** A page under the locale home, e.g. `/privacy` (default locale) or `/fr/privacy`. */
export function localeRoutePath(locale: AppLocale, slug: string) {
  return `${localePath(locale).replace(/\/$/, "")}/${slug}`;
}

/**
 * Canonical URL of the current page in `locale`, e.g. `("en", "/blog/x")` → `/blog/x`, `("fr", "/blog/x")` → `/fr/blog/x`.
 * Links must never point at `/en/...`: that URL only redirects, and every page linking to it sends crawlers
 * through a redirect hop. The language choice is remembered client-side instead (see `LocaleLink`).
 */
export function localeSwitchPath(locale: AppLocale, route = "") {
  return route ? localeRoutePath(locale, route.replace(/^\//, "")) : localePath(locale);
}

/**
 * Languages submitted to search engines: every page in these languages is `index, follow`, listed in the
 * sitemap and part of each hreflang cluster. A locale left out still renders for visitors but becomes
 * `noindex, follow` and drops out of the sitemap and hreflang (the blog is indexed in every published language
 * regardless, see `blogAlternates`). All six are indexed; remove one here to take it out of search again.
 * Must include the default locale (it is every cluster's x-default).
 */
export const INDEXED_LOCALES = ["en", "fr", "de", "es", "pt-BR", "pt-PT"] as const satisfies readonly AppLocale[];

export function isIndexedLocale(locale: string): boolean {
  return (INDEXED_LOCALES as readonly string[]).includes(locale);
}

/** hreflang map over the indexed languages only, with the default locale as x-default. */
export function indexedLanguages(urlFor: (locale: AppLocale) => string) {
  return {
    ...Object.fromEntries(INDEXED_LOCALES.map((locale) => [locale, urlFor(locale)])),
    "x-default": urlFor(routing.defaultLocale),
  };
}

/** Robots directive for a page: indexable only in an indexed language; links are always followed. */
export function localeRobots(locale: string, indexable = true) {
  return { index: indexable && isIndexedLocale(locale), follow: true };
}
