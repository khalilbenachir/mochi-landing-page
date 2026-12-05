# The Mochi Journal

The blog publishes eleven guides and an editorial-policy page in all six site languages:
English under `/blog`, plus `/fr/blog`, `/de/blog`, `/es/blog`, `/pt-BR/blog` and `/pt-PT/blog`.
URLs select the language regardless of browser preferences or saved locale cookies. The
language switcher preserves the current page, and explicit `/en/...` URLs canonicalize to
their unprefixed English counterparts.
The index and all reading pages reuse the site's existing header and footer. The body
follows the supplied Journal references: a writer mascot masthead, category pills,
featured guide, three-column cards, pastel article heroes, sticky contents and sharing,
a quick answer, inline app CTA, article questions, and related reading.

The privacy topic reuses `/blog/private-period-app-iphone`; existing tracking and
calendar-comparison URLs remain valid. Unknown slugs return 404. Every language shows the same
header and footer with a Blog link. All six currently publish a blog; if a supported language
is removed from `BLOG_LOCALES`, its blog routes redirect (307) to the English fallback.
Switching language on a blog page keeps the same page.

## Structure

`BlogCard`, `BlogArticle`, `BlogCta`, `BlogShell`, and `BlogFilters` expose compound APIs.
Article content and cards are Server Components that read labels with `useTranslations("Blog")`
and the locale with `useBlogLocale()`. `BlogFilters.client.tsx` owns only the selected category
(mirrored to `?category=`); counts are pluralized on the server. The contents and share controls
(`ArticleNavigation`) are the only client island on an article. Share buttons use the official
brand marks as inline SVG. Article questions use native `details`.

- `locales.ts`: `BLOG_LOCALES`, the single switch for which languages publish the blog.
- `content/catalog.ts`: slugs, categories, section IDs, sources, artwork, tone, release dates,
  the featured flag, newest-first ordering and related-post selection.
- `content/articles/<locale>/<id>.json`: article prose (title, description, alt text, intro,
  sections, optional `table`, questions). Category labels come from `Blog.categories`.
  `description` is shared by metadata, cards, the article hero and JSON-LD. Paragraphs accept
  plain strings or arrays of strings and `{ "postId": "methods", "label": "translated link text" }`
  segments. Link IDs are validated against the catalog, URLs use the current blog locale,
  and reading time counts link labels as visible text. Raw HTML is not supported.
- `messages/<locale>.json` → `Blog`: interface labels, source names and the editorial page.

`client-boundary.test.ts` keeps article JSON and whole message files out of client bundles.

### Adding an article

1. Add the catalog entry (new `BlogPostId`, slug, category, image, tone, `publishedAt`, sections).
2. Add `content/articles/<locale>/<id>.json` for every blog locale and register it in `content/copy.ts`.
3. Add any new source to `src/lib/editorial-sources.ts` and `Blog.sources`.

Type checks and `catalog.test.ts` fail until the copy, sections, tables and artwork are complete.

### Adding a language

Add the locale to `BLOG_LOCALES`, translate the `Blog` and `PeriodEducationFAQ` namespaces, and
add `content/articles/<locale>/` with every article, registered in the `ARTICLES` map in
`content/copy.ts`. That map and `messages.test.ts` reject a partial translation. Links, the
redirect, canonicals, hreflang alternates, JSON-LD, the sitemap and static params follow
automatically: never write a blog path by hand, use `blogRoutes(locale)` / `blogPath(...)`.
`tests/e2e/blog.spec.ts` checks routing for every language in both states.

## Editorial work

The nine articles received the embedded editing workflow from
[Humanizer](https://github.com/blader/humanizer/blob/main/SKILL.md), followed by a check
of claims and citations. All 43 article sections were covered. No clinician review,
fictional author, or measured prediction accuracy is claimed. Worked calendar examples
are explicitly illustrative rather than descriptions of Mochi's algorithm.

Health guidance links to primary sources: CDC menstrual hygiene, ACOG's first-period
guide, NHS period pain and period problems, and the US Office on Women's Health on the
cycle and PMS, plus Cleveland Clinic on the overlapping cycle phases. Pad advice distinguishes the CDC's every-few-hours guidance from ACOG's
4–8-hour range and tells readers to follow product instructions and change sooner as
needed. The table does not invent one universal overnight wear time. Severe or
worsening pain that has not responded to pain relief is identified as needing urgent
medical care. Product statements are attributed to Mochi's published information.

Publication dates are deliberate release dates, not build timestamps. When revising a
published guide substantively, update its visible date, metadata, JSON-LD and sitemap
together. Add new catalog entries and copy together so content-integrity checks cover
the complete guide.

## Artwork

The original illustrations were redrawn in ChatGPT on 13 November 2026 from the iOS app's own Mochi
(`mochi-face-happy.png` and `mochi-scene-plus.png`) as the reference, keeping each scene from
the first set (10 November 2026) and dropping the yellow stars and sparkles. The deployed images are WebP files under `public/blog-art`.
New illustrations and legacy hero cutouts preserve transparency. They are editorial
art, not medical results or verified app screenshots.

| File under `public/blog-art` | Dimensions | Purpose |
| --- | --- | --- |
| `companion-mochi.webp` | 600×530 | The app's Mochi hugging a heart and waving, for the in-article "Let Mochi keep you company" card |
| `journal-writer.webp` | 1200×860 | The app's Mochi in a lavender beret, writing in an open journal (ChatGPT, from the app's Mochi references) |
| `pad-care-mochi.webp` | 1200×800 | Mochi on its cushion with a pad and a purple clock |
| `period-blood-loss-mochi-v3.webp` | 1200×800 | Tired Mochi on its cushion beside a period pad, measuring jug and pink droplet |
| `cycle-phases-mochi.webp` | 1200×800 | Mochi on its cushion beside the cycle wheel |
| `period-predictions-mochi.webp` | 1200×800 | Mochi on its cushion with a calendar |
| `period-cramps-mochi.webp` | 1200×800 | Mochi hugging a hot-water bottle |
| `cycle-moods-mochi.webp` | 1200×800 | Mochi with a heart thought bubble |
| `getting-started-mochi.webp` | 1200×800 | Mochi waving beside a generic illustrated phone |
| `tracking-cutout-mochi.webp` | 1200×800 | Mochi with a calendar and pencil |
| `privacy-cutout-mochi.webp` | 1200×800 | Mochi holding a lavender lock shield |
| `methods-cutout-mochi.webp` | 1200×800 | Mochi between a calendar and a phone checklist |

Full prompts, references and encoding settings are recorded in `docs/blog/`
(`artwork-prompts.json`, `redesign-artwork-prompts.json`).
The original tracking, privacy and comparison cards that the redesigned heroes were derived
from are kept as provenance in `docs/blog/reference-art/`; they are not deployed.
The Flo-alternatives comparison (16 November 2026) adds `flo-alternatives-mochi.webp`,
a 1200×800 illustration generated from the existing Mochi references. Its marketing review,
fact-check decisions and image prompts are in
`docs/blog/flo-alternatives-editorial-review-2026-11-16.md`.
New images use `cwebp -q 82 -resize 1200 0`; the cycle wheel uses quality 70,
alpha quality 10 and method 6 to keep its bitmap below 100 KB. The writer's natural
aspect ratio is preserved. No screenshot of the supplied layout is embedded as UI.

The menstrual blood-loss guide (20 November 2026) uses `period-blood-loss-mochi-v3.webp`,
generated with ChatGPT's built-in image tool from the existing Mochi artwork. Its prompts,
references and encoding settings are in `docs/blog/blood-loss-artwork-2026-11-20.json`.
It includes complete copy in all six languages and distinguishes blood from total menstrual fluid,
labels daily, yearly and lifetime calculations as illustrative, and links heavy-bleeding
and urgent-care advice to clinical sources. Its four questions also populate the existing
FAQ structured data; no clinical review is claimed.

The same-day editorial rewrite uses ten sections, combines the three period-duration
questions into one comparison, and discusses yearly and lifetime totals together.
All eight requested search topics and four FAQ answers remain covered in every language.
The prose uses direct language, removes repeated calculation caveats, and keeps the
distinction between blood and menstrual fluid alongside the heavy-bleeding advice.

## Verification

`npm run check` covers types, style policy, assets, translations, article completeness
and the production test build. Playwright checks English routes, metadata, structured
data, no-JavaScript reading, translated 404s, language switching, category filters,
clipboard sharing, native questions, mobile contents, keyboard FAQs, responsive
layout, and desktop/mobile index, article and editorial screenshots. Existing site
checks cover the shared navigation, footer and locale behavior.

## SEO refresh (24 November 2026)

Driven by the first Search Console export (13–22 November). Drafted section by section in
ChatGPT from a fixed fact sheet, then checked against the cited sources before import:

- **Pads** (`updatedAt` 2026-11-24): answer-first intro with ACOG's 4–8 hours, eight sections
  covering heavy flow (NHS heavy-period signs), pads per day (labelled as a rough estimate),
  overnight and 12-hour wear, full-pad signs, liners and skin comfort; seven FAQ items matching
  real queries in each language ("wie oft Binde wechseln", "de quantas em quantas horas trocar o absorvente"…).
- **Phases**: overview table, cycle-length section giving both womenshealth.gov (24–38 days) and
  Cleveland Clinic (21–35 days) ranges with attribution. The French title leads with
  "Cycle menstruel de la femme", the phrasing that already ranked.
- **Moods**: one section per phase. Follicular and ovulation mood effects are framed as
  "some people notice" because evidence is limited; PMS/PMDD figures come from womenshealth.gov;
  includes an urgent-help line.
- **New: Apple Watch period prediction** (`apple-watch-period-prediction`), sourced only from
  Apple's Cycle Tracking support page. It makes no claim that Mochi has a Watch app or Health sync, and
  reuses the predictions artwork until a dedicated illustration exists.

No clinician review is claimed. `updatedAt` drives the visible "Updated" date, `dateModified`,
Open Graph `modifiedTime` and the sitemap `lastmod`.
The free next-period calculator lives outside the blog in `src/features/calculator`.

## Period cramps expansion (5 December 2026)

The cramps guide (`updatedAt` 2026-12-05) grew from four short sections (~460 words) to nine
sections, a causes table and eight questions in every language. Facts come only from NHS
Period pain and the MSD Manual's consumer page on menstrual cramps (new source
`menstrualCramps`, reviewed June 2026): prostaglandins and womb contractions, primary vs
secondary dysmenorrhoea, timing (up to three days, peaking about 24 hours after bleeding
starts), NHS self-help, the painkillers the NHS names (without doses or timing), GP
treatments, the NHS list of underlying conditions and when to see a doctor. Same-day warning
signs (sudden new pain, fever, unusual discharge) follow the MSD Manual. Emergency numbers are
localised (NHS 111 in English, 15/112 in French, 112, SAMU 192 in Brazil, SNS 24 in Portugal).
Internal links point to the tracking and blood-loss guides. No clinician review is claimed.

## Tracking and app-vs-calendar expansion (5 December 2026)

`how-to-track-your-period` and `period-app-vs-calendar` (both `updatedAt` 2026-12-05) were the
next-thinnest guides. Tracking adds why to track, a cycle-counting section with an age table and
the full list of "see a doctor" signs, all from the US Office on Women's Health page already cited
as `menstrualCycle` (24–38 days regular, 90 days without a period, heavy-bleeding thresholds), plus
the NHS three-missed-periods line. App vs calendar adds cycle-length and prediction rows to the
table, a privacy checklist sourced to Apple's App Store privacy labels (`appPrivacy`) and the 2021
FTC Flo order (`floFtc`), and a section on switching methods. Both link to related guides (late
period, Flo alternatives, private iPhone app). No new sources; no clinician review is claimed.

## Predictions and privacy expansion (5 December 2026)

`how-period-trackers-predict` (~400 → ~1,550 words in English) explains calendar arithmetic using
Apple's published Cycle Tracking method as the only documented example (predictions from logged
periods and cycle length; fertile window = estimated next start minus a 13-day luteal phase;
retrospective wrist-temperature ovulation estimates), adds NHS irregular-period ranges (under
21 or over 35 days) and causes, and a "how to get more useful predictions" list. It describes no
Mochi algorithm. `private-period-app-iphone` adds why period data needs care (2021 FTC Flo order)
and Apple Health encryption (on-device when locked; end-to-end iCloud sync with two-factor
authentication), plus three questions. Both `updatedAt` 2026-12-05; no new sources.

## Medical review (support added 5 December 2026)

Articles stay attributed to Mochi as publisher; no individual author is named. A guide can carry a
completed medical review:

1. Add the reviewer to `MEDICAL_REVIEWERS` in `content/reviewers.ts` (name as they want it shown,
   credentials, optional https link to a professional register or clinic profile). Only add someone
   who has agreed to be named.
2. Set `review: { reviewerId, reviewedAt }` on the catalog entry, using the date they approved this
   version. `reviewers.test.ts` rejects unknown reviewers, future dates and reviews older than the
   post's `updatedAt`: a substantive update needs a new review or the `review` field removed.

The article then shows "Medically reviewed by {name}, {credentials}, on {date}" under the byline
(`Blog.medicalReview`), the BlogPosting's WebPage gains `reviewedBy` (Person) and `lastReviewed`, and
the editorial policy switches to `editorial.sections.publisher.bodyReviewed`. Until then nothing
changes on the site, and the policy keeps saying no clinician reviews the articles.
