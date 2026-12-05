import type { MetadataRoute } from "next";
import { SITE_URL } from "@/features/landing/content/landing";
import { LEGAL_PAGE_SLUGS } from "@/features/legal/pages";
import { CALCULATOR_SLUG, OVULATION_CALCULATOR_SLUG } from "@/features/calculator/content/calculate";
import { BLOG_PAGE_SEGMENTS, BLOG_POSTS, postModifiedAt } from "@/features/blog/content/catalog";
import { BLOG_LOCALES } from "@/features/blog/locales";
import { blogAlternates } from "@/features/blog/metadata";
import { indexedLanguages, INDEXED_LOCALES, isIndexedLocale, localePath, localeRoutePath, type AppLocale } from "@/i18n/routing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const CALCULATOR_SLUGS: readonly string[] = [CALCULATOR_SLUG, OVULATION_CALCULATOR_SLUG];
  const localized = ["", ...CALCULATOR_SLUGS, ...LEGAL_PAGE_SLUGS].flatMap((slug) => {
    const urlFor = (locale: AppLocale) => `${SITE_URL}${slug ? localeRoutePath(locale, slug) : localePath(locale)}`;
    const languages = indexedLanguages(urlFor);

    return INDEXED_LOCALES.map((locale) => ({
      url: urlFor(locale),
      changeFrequency: "monthly" as const,
      priority: CALCULATOR_SLUGS.includes(slug) ? 0.8 : slug ? 0.3 : 1,
      alternates: { languages },
    }));
  });

  // One entry per published, indexed translation, sharing the alternates the pages declare.
  // Only indexable pages belong here: noindex languages and noindex posts are left out.
  const blog: MetadataRoute.Sitemap = BLOG_PAGE_SEGMENTS.flatMap((segments) => {
    const post = BLOG_POSTS.find(({ slug }) => segments.length === 1 && segments[0] === slug);
    if (post?.noindex) return [];
    return BLOG_LOCALES.filter(isIndexedLocale).map((locale) => {
      const { canonical, languages } = blogAlternates(locale, segments);
      return {
        url: canonical,
        changeFrequency: "monthly" as const,
        priority: 0.5,
        alternates: { languages },
        ...(post ? { lastModified: postModifiedAt(post) } : {}),
      };
    });
  });
  return [...localized, ...blog];
}
