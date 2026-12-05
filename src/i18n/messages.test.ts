import { describe, expect, it } from "vitest";
import de from "../../messages/de.json";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import fr from "../../messages/fr.json";
import ptBR from "../../messages/pt-BR.json";
import ptPT from "../../messages/pt-PT.json";
import { INDEXED_LOCALES, isIndexedLocale, LOCALE_META, localePath, localeSwitchPath, routing, type AppLocale } from "./routing";
import { isBlogLocale } from "@/features/blog/locales";

const MESSAGES = {
  en,
  fr,
  de,
  es,
  "pt-BR": ptBR,
  "pt-PT": ptPT,
} satisfies Record<AppLocale, unknown>;

// Editorial namespaces exist only in BLOG_LOCALES; every other namespace is shared by all locales.
const EDITORIAL_NAMESPACES = ["Blog", "PeriodEducationFAQ"] as const;
const sharedMessages = Object.fromEntries(Object.entries(en).filter(([key]) => !EDITORIAL_NAMESPACES.some((namespace) => namespace === key)));

function messagePaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return [prefix];
  }

  return Object.entries(value).flatMap(([key, child]) =>
    messagePaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

function messageValues(value: unknown): unknown[] {
  if (typeof value !== "object" || value === null) return [value];
  return Object.values(value).flatMap(messageValues);
}

describe("localized messages", () => {
  it("ships a message file and metadata for every routed locale", () => {
    expect(Object.keys(MESSAGES).sort()).toEqual([...routing.locales].sort());
    expect(Object.keys(LOCALE_META).sort()).toEqual([...routing.locales].sort());
  });

  for (const locale of routing.locales.filter((candidate) => candidate !== routing.defaultLocale)) {
    it(`keeps ${locale} keys in lockstep with the English source schema`, () => {
      const schema = isBlogLocale(locale) ? en : sharedMessages;
      expect(messagePaths(MESSAGES[locale]).sort()).toEqual(messagePaths(schema).sort());
    });
  }

  it("publishes editorial namespaces exactly in BLOG_LOCALES", () => {
    for (const namespace of EDITORIAL_NAMESPACES) {
      for (const locale of routing.locales) {
        if (isBlogLocale(locale)) expect(MESSAGES[locale]).toHaveProperty(namespace);
        else expect(MESSAGES[locale]).not.toHaveProperty(namespace);
      }
    }
  });

  it("only stores strings in message files", () => {
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      for (const value of messageValues(messages)) {
        expect(typeof value, locale).toBe("string");
      }
    }
  });

  it("keeps the default locale canonical and switches language straight to canonical URLs", () => {
    expect(routing.defaultLocale).toBe("en");
    expect(localePath("en")).toBe("/");
    // No `/en/...` switch links: that prefix only redirects, which crawlers then find on every page.
    expect(localeSwitchPath("en")).toBe("/");
    expect(localeSwitchPath("en", "/blog/x")).toBe("/blog/x");
    for (const locale of routing.locales) {
      if (locale === "en") continue;
      expect(localePath(locale)).toBe(`/${locale}`);
      expect(localeSwitchPath(locale)).toBe(`/${locale}`);
      expect(localeSwitchPath(locale, "/blog/x")).toBe(`/${locale}/blog/x`);
    }
  });

  it("indexes the default locale and keeps x-default inside the indexed set", () => {
    expect(isIndexedLocale(routing.defaultLocale)).toBe(true);
    expect(INDEXED_LOCALES.every((locale) => (routing.locales as readonly string[]).includes(locale))).toBe(true);
  });
});
