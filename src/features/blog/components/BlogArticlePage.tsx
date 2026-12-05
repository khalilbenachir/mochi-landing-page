import Image from "next/image";
import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { reviewerFor } from "../content/reviewers";
import { HeartOutline } from "@/features/landing/components/shared/decor";
import { LANDING_ASSETS } from "@/features/landing/content/assets";
import { SITE_URL } from "@/features/landing/content/landing";
import { TERMS_SUMMARY_ICONS } from "@/features/terms/content/terms";
import { CALCULATOR_ART } from "@/features/calculator/content/assets";
import { CALCULATOR_SLUG } from "@/features/calculator/content/calculate";
import { localeRoutePath } from "@/i18n/routing";
import { sourceHref, type EditorialSourceId } from "@/lib/editorial-sources";
import { BLOG_ART_SIZE, BLOG_POSTS, postModifiedAt, relatedPosts, type BlogPost, type BlogSection } from "../content/catalog";
import { articleReadingMinutes, articleSourceIds, getArticleCopy, getArticleSection, type ArticleTable } from "../content/copy";
import { PosterStage } from "@/features/landing/components/shared/PosterStage";
import { useBlogLocale, useBlogRoutes } from "../i18n";
import { BLOG_SEGMENT } from "../locales";
import { ArticleNavigation } from "./ArticleNavigation";
import { BlogArticle } from "./BlogArticle";
import { BlogCard } from "./BlogCard";
import { BlogCta } from "./BlogCta";
import { BlogFaq } from "./BlogFaq.client";
import { BlogShell } from "./BlogShell";
import { BlogStructuredData } from "./BlogStructuredData";
import { PostCard } from "./PostCard";

function useSourceLinks() {
  const t = useTranslations("Blog");
  const locale = useBlogLocale();
  return (ids: readonly EditorialSourceId[]) => ids.map((id) => ({ href: sourceHref(id, locale), label: t(`sources.${id}`) }));
}

/** A table on wide containers, a stacked list on narrow ones; both come from the same article data. */
function ArticleTableView({ table: { caption, columns, rows } }: { table: ArticleTable }) {
  return (
    <div className="@container mt-[18px] min-w-0">
      <div className="overflow-hidden rounded-[16px] border border-blog-border bg-white">
        <table className="hidden w-full border-collapse text-left text-[14px] leading-[1.4] @xl:table [&_th]:px-[14px] [&_th]:py-[10px] [&_th]:font-heavy [&_td]:px-[14px] [&_td]:py-[10px] [&_td]:align-top [&_tbody_tr]:border-t [&_tbody_tr]:border-blog-border">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-blog-lavender">
            <tr>
              {columns.map((text) => (
                <th key={text} scope="col">
                  {text}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([heading, ...cells]) => (
              <tr key={heading}>
                <th scope="row">{heading}</th>
                {cells.map((text, index) => (
                  <td key={columns[index + 1]}>{text}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <ol aria-label={caption} className="m-0 list-none p-0 text-[14px] leading-[1.5] @xl:hidden">
          {rows.map(([heading, ...cells]) => (
            <li key={heading} className="border-blog-border pb-[16px] [&+li]:border-t">
              <div className="bg-blog-lavender px-[16px] py-[12px] font-heavy text-ink-navy">{heading}</div>
              <dl className="space-y-[12px] px-[16px] pt-[12px]">
                {cells.map((text, index) => (
                  <div key={columns[index + 1]}>
                    <dt className="font-heavy">{columns[index + 1]}</dt>
                    <dd className="m-0 break-words">{text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ArticleHero({ post }: { post: BlogPost }) {
  const imageAlt = useTranslations("Common.imageAlt");
  const t = useTranslations("Blog");
  const format = useFormatter();
  const reviewer = reviewerFor(post.review);
  const locale = useBlogLocale();
  const routes = useBlogRoutes();
  const copy = getArticleCopy(post, locale);
  const category = t(`categories.${post.category}`);

  return (
    <section className={post.tone} aria-labelledby="article-title">
      <PosterStage
        spacing="none"
        className="grid grid-cols-[1.6fr_1fr] items-center gap-[20px] px-56 py-[22px] max-nav:grid-cols-1 max-nav:gap-0 max-nav:px-[24px] max-phone:px-[20px] max-phone:pt-[18px]"
      >
        <BlogArticle.Header>
          <nav aria-label={t("back")} className="mb-[12px] flex gap-[9px] text-[14px] font-heavy">
            <Link href={routes.index} className="underline-offset-4 hover:underline">
              {t("navigation")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={routes.topic(post.category)} className="underline-offset-4 hover:underline">
              {category}
            </Link>
          </nav>
          <BlogCard.Category>{category}</BlogCard.Category>
          <h1
            id="article-title"
            className="mt-[10px] wrap-anywhere text-pretty text-[44px] font-max leading-[1.03] tracking-[-0.03em] max-poster:text-[39px] max-phone:text-[34px]"
          >
            {copy.title}
          </h1>
          <p className="mt-[10px] text-[20px] font-semibold leading-[1.3] max-phone:text-[18px]">{copy.description}</p>
          <BlogArticle.Meta>
            <Image src={LANDING_ASSETS.appIcon} width={36} height={36} alt={imageAlt("appIcon")} aria-hidden="true" className="size-[36px] rounded-full" />
            <Link href={routes.editorial} className="font-heavy underline-offset-4 hover:underline">
              {t("byline")}
            </Link>
            <span aria-hidden="true">·</span>
            <span>
              {post.updatedAt ? t("updated") : t("published")}{" "}
              <time dateTime={postModifiedAt(post)}>{format.dateTime(new Date(postModifiedAt(post)), { dateStyle: "long", timeZone: "UTC" })}</time>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t("readTime", { minutes: articleReadingMinutes(post, locale) })}</span>
          </BlogArticle.Meta>
          {reviewer && post.review ? (
            <p className="mt-[6px] text-[13px] font-semibold leading-[1.4] text-ink-slate">
              {t.rich("medicalReview", {
                name: reviewer.name,
                credentials: reviewer.credentials,
                date: format.dateTime(new Date(post.review.reviewedAt), { dateStyle: "long", timeZone: "UTC" }),
                strong: (chunks) =>
                  reviewer.url ? (
                    <a href={reviewer.url} rel="noopener" className="font-heavy underline-offset-4 hover:underline">
                      {chunks}
                    </a>
                  ) : (
                    <span className="font-heavy">{chunks}</span>
                  ),
              })}
            </p>
          ) : null}
        </BlogArticle.Header>
        <Image
          src={post.image}
          alt={copy.imageAlt}
          {...BLOG_ART_SIZE}
          priority
          sizes="(max-width: 760px) 320px, 420px"
          className="h-auto max-h-[270px] w-full object-contain max-nav:max-h-[200px] max-nav:max-w-[340px] max-nav:justify-self-center"
        />
      </PosterStage>
    </section>
  );
}

function QuickAnswer({ intro }: { intro: string }) {
  const imageAlt = useTranslations("Common.imageAlt");
  const t = useTranslations("Blog");
  return (
    <section id="quick-answer" aria-labelledby="quick-answer-title" className="flex scroll-mt-[24px] items-end gap-[14px] max-phone:gap-[10px]">
      <Image
        src={LANDING_ASSETS.faces.headerHappy}
        alt={imageAlt("mochi")}
        aria-hidden="true"
        width={256}
        height={238}
        className="mb-[-4px] h-auto w-[72px] shrink-0 -rotate-6 max-phone:w-[52px]"
      />
      {/* Mochi "says" the answer: a speech bubble whose tail points back at Mochi. */}
      <div className="relative min-w-0 flex-1 rounded-[24px] rounded-bl-[6px] border-2 border-blog-pink bg-white px-[22px] pt-[16px] pb-[18px] [box-shadow:0_6px_0_var(--color-blog-pink)] before:absolute before:-left-[12px] before:bottom-[10px] before:border-y-[8px] before:border-r-[12px] before:border-y-transparent before:border-r-blog-pink max-phone:px-[16px]">
        <h2
          id="quick-answer-title"
          className="inline-flex items-center rounded-full bg-blog-pink px-[12px] py-[5px] text-[13px] font-max uppercase leading-none tracking-[0.08em] text-mochi-pink-ink"
        >
          {t("quickAnswer")}
        </h2>
        <p className="mt-[10px] text-[17px] font-semibold leading-[1.5] max-phone:text-[16px]">{intro}</p>
      </div>
    </section>
  );
}

function ArticleSection({ post, section: { id, sources } }: { post: BlogPost; section: BlogSection }) {
  const t = useTranslations("Blog");
  const sourceLinks = useSourceLinks();
  const routes = useBlogRoutes();
  const section = getArticleSection(post, id, useBlogLocale());

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <BlogArticle.Heading id={`${id}-title`}>{section.title}</BlogArticle.Heading>
      {Object.entries(section.paragraphs ?? {}).map(([key, text]) => (
        <p key={key}>
          {typeof text === "string"
            ? text
            : text.map((part, index) => {
                if (typeof part === "string") return part;
                const target = BLOG_POSTS.find(({ id }) => id === part.postId)!;
                return (
                  <Link key={index} href={routes.post(target.slug)} className="text-blog-link underline underline-offset-4">
                    {part.label}
                  </Link>
                );
              })}
        </p>
      ))}
      {section.items ? (
        <ul>
          {Object.entries(section.items).map(([key, text]) => (
            <li key={key}>{text}</li>
          ))}
        </ul>
      ) : null}
      {section.after ? <p>{section.after}</p> : null}
      {section.note ? <aside className="mt-[14px] rounded-[12px] bg-blog-pink px-[18px] py-[13px] text-[14px] leading-[1.45]">{section.note}</aside> : null}
      {section.table ? <ArticleTableView table={section.table} /> : null}
      {sources ? <BlogArticle.SectionSources label={`${t("sourceLabel")}: ${section.title}`} sources={sourceLinks(sources)} /> : null}
    </section>
  );
}

/** In-article app CTA: the companion Mochi pops over a violet card, next to the App Store badge. */
function ArticleCta() {
  const imageAlt = useTranslations("Common.imageAlt");
  const t = useTranslations("Blog");
  return (
    <section
      className="relative mt-[56px] grid grid-cols-[150px_1fr_auto] [--spacing:1px] items-center gap-x-[22px] rounded-[24px] bg-[linear-gradient(120deg,var(--color-island-band),var(--color-blog-cta-glow))] px-[26px] py-[22px] text-white [box-shadow:0_14px_30px_var(--color-blog-cta-shadow)] max-poster:grid-cols-[120px_1fr] max-poster:gap-y-[16px] max-nav:mt-[84px] max-nav:grid-cols-1 max-nav:justify-items-center max-nav:px-[20px] max-nav:pb-[24px] max-nav:pt-[78px] max-nav:text-center"
      aria-labelledby="article-cta-title"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]" aria-hidden="true">
        <div className="absolute -right-[60px] -top-[80px] size-[260px] rounded-full bg-[radial-gradient(closest-side,var(--color-blog-cta-light),transparent)]" />
        <HeartOutline className="absolute right-[34%] top-[14px] w-[22px] rotate-12 text-white/35 max-nav:hidden" strokeWidth={2.4} />
        <HeartOutline className="absolute bottom-[12px] left-[42%] w-[16px] -rotate-12 text-white/25" strokeWidth={2.4} />
      </div>
      <Image
        src="/blog-art/companion-mochi.webp"
        width={600}
        height={530}
        alt={imageAlt("mochi")}
        aria-hidden="true"
        sizes="(max-width: 760px) 130px, 170px"
        className="relative z-1 -mt-[64px] -ml-[6px] h-auto w-[170px] max-w-none -rotate-6 animate-float [filter:drop-shadow(0_8px_10px_var(--color-blog-cta-shadow))] max-poster:w-[140px] max-nav:absolute max-nav:left-1/2 max-nav:top-[-62px] max-nav:m-0 max-nav:w-[130px] max-nav:-translate-x-1/2"
      />
      <div className="relative z-1 min-w-0">
        <h2 id="article-cta-title" className="text-pretty text-[26px] font-max leading-[1.1] tracking-[-0.02em] max-phone:text-[23px]">
          {t("inlineCtaTitle")}
        </h2>
        <p className="mt-[6px] max-w-[440px] text-[15px] font-semibold leading-[1.4] text-white/90 max-nav:mx-auto">{t("inlineCtaDescription")}</p>
      </div>
      <div className="relative z-1 flex items-center max-poster:col-start-2 max-nav:col-start-1">
        <BlogCta.Store />
      </div>
    </section>
  );
}

/** Cycle articles hand readers to the calculator: the questions they read about, answered with their own dates. */
function CalculatorPromo() {
  const imageAlt = useTranslations("Common.imageAlt");
  const t = useTranslations("Blog");
  const locale = useBlogLocale();
  return (
    <aside
      aria-labelledby="calculator-promo-title"
      className="mt-[40px] grid grid-cols-[120px_1fr] items-center gap-x-[20px] rounded-[24px] border-2 border-blog-border bg-white p-[20px] max-phone:grid-cols-1 max-phone:justify-items-center max-phone:text-center"
    >
      <Image
        src={CALCULATOR_ART.period.src}
        width={CALCULATOR_ART.period.width}
        height={CALCULATOR_ART.period.height}
        alt={imageAlt("mochi")}
        aria-hidden="true"
        sizes="120px"
        className="h-auto w-[120px] -rotate-3"
      />
      <div className="min-w-0">
        <h2 id="calculator-promo-title" className="text-[22px] font-max leading-[1.15]">
          {t("calculatorPromo.title")}
        </h2>
        <p className="mt-[6px] text-[15px] font-semibold leading-[1.45]">{t("calculatorPromo.body")}</p>
        <a
          href={localeRoutePath(locale, CALCULATOR_SLUG)}
          className="mt-[12px] inline-flex items-center gap-[8px] rounded-full bg-closing-band px-[18px] py-[10px] text-[15px] font-heavy text-white"
        >
          {t("calculatorPromo.button")}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </aside>
  );
}

function ArticleNotice() {
  const imageAlt = useTranslations("Common.imageAlt");
  const t = useTranslations("Blog");
  return (
    <aside className="mt-[14px] flex items-center gap-[12px] rounded-[18px] bg-journal-warning px-[16px] py-[10px] text-[14px] font-medium leading-[1.5]">
      <Image
        src={TERMS_SUMMARY_ICONS.warning}
        alt={imageAlt("icon")}
        aria-hidden="true"
        width={256}
        height={270}
        className="h-auto w-[40px] shrink-0 -rotate-6"
      />
      <p>{t("articleNotice")}</p>
    </aside>
  );
}

function ArticleQuestions({ post }: { post: BlogPost }) {
  const t = useTranslations("Blog");
  const copy = getArticleCopy(post, useBlogLocale());
  return (
    <section className="mt-[26px]" aria-labelledby="article-questions">
      <BlogArticle.Heading id="article-questions" className="mb-[14px]">
        {t("questionsHeading")}
      </BlogArticle.Heading>
      <BlogFaq items={Object.entries(copy.faq).map(([id, { question, answer }]) => ({ id, question, answer }))} />
    </section>
  );
}

function ArticleSources({ post }: { post: BlogPost }) {
  const t = useTranslations("Blog");
  const sourceLinks = useSourceLinks();
  const routes = useBlogRoutes();
  return (
    <BlogArticle.Sources heading={t("sourcesToggle")} sources={sourceLinks(articleSourceIds(post))}>
      <p className="mt-[16px] text-[13px] font-normal leading-[1.5]">{t("commercialNote")}</p>
      <Link href={routes.editorial} className="mt-[10px] inline-block text-[13px] font-heavy underline underline-offset-4">
        {t("editorialLink")}
      </Link>
    </BlogArticle.Sources>
  );
}

function RelatedPosts({ post }: { post: BlogPost }) {
  const t = useTranslations("Blog");
  return (
    <BlogShell.Container className="pb-[32px] pt-[12px]">
      <section aria-labelledby="related-posts">
        <BlogArticle.Heading id="related-posts" className="mb-[22px]">
          {t("related")}
        </BlogArticle.Heading>
        <div className="grid grid-cols-3 gap-[22px] max-nav:grid-cols-1">
          {relatedPosts(post).map((item) => (
            <PostCard key={item.id} post={item} />
          ))}
        </div>
      </section>
    </BlogShell.Container>
  );
}

export function BlogArticlePage({ post }: { post: BlogPost }) {
  const t = useTranslations("Blog");
  const locale = useBlogLocale();
  const routes = useBlogRoutes();
  const copy = getArticleCopy(post, locale);
  const navigationItems = [
    { id: "quick-answer", label: t("quickAnswer") },
    ...post.sections.map(({ id }) => ({ id, label: getArticleSection(post, id, locale).title })),
  ];
  const imageAlt = useTranslations("Common.imageAlt");
  const shareLabels = {
    mochiAlt: imageAlt("mochi"),
    heading: t("onThisPage"),
    share: t("shareHeading"),
    copy: t("copyLink"),
    copied: t("copiedLink"),
    error: t("copyError"),
    x: t("shareX"),
    facebook: t("shareFacebook"),
    whatsApp: t("shareWhatsApp"),
  };

  return (
    <BlogShell.Root className="bg-white">
      <BlogStructuredData post={post} />
      <BlogShell.Header route={`/${BLOG_SEGMENT}/${post.slug}`} />
      <BlogArticle.Root>
        <ArticleHero post={post} />
        <PosterStage spacing="none" className="px-31 max-nav:px-[20px]">
          <BlogArticle.Layout>
            <ArticleNavigation items={navigationItems} title={copy.title} url={`${SITE_URL}${routes.post(post.slug)}`} labels={shareLabels} />
            <div className="min-w-0">
              <QuickAnswer intro={copy.intro} />
              <BlogArticle.Content>
                {post.sections.map((section) => (
                  <ArticleSection key={section.id} post={post} section={section} />
                ))}
              </BlogArticle.Content>
              {post.category === "cycle-basics" ? <CalculatorPromo /> : null}
              <ArticleCta />
              <ArticleNotice />
              <ArticleQuestions post={post} />
              <ArticleSources post={post} />
            </div>
          </BlogArticle.Layout>
        </PosterStage>
      </BlogArticle.Root>
      <RelatedPosts post={post} />
    </BlogShell.Root>
  );
}
