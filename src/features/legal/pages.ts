/** Every legal page routed under each locale home, with its message namespace. All are noindex and kept out of the sitemap. */
export const LEGAL_PAGES = { privacy: "PrivacyPolicy", terms: "TermsOfUse" } as const;
export type LegalPageSlug = keyof typeof LEGAL_PAGES;
export const LEGAL_PAGE_SLUGS = Object.keys(LEGAL_PAGES) as LegalPageSlug[];
