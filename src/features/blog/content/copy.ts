import type { BlogLocale } from "../locales";
import { BLOG_POSTS, type BlogPost, type BlogPostId } from "./catalog";
import enAppleWatch from "./articles/en/appleWatch.json";
import enLatePeriod from "./articles/en/latePeriod.json";
import enTampons from "./articles/en/tampons.json";
import enCups from "./articles/en/cups.json";
import enDischarge from "./articles/en/discharge.json";
import enPadTypes from "./articles/en/padTypes.json";
import enPms from "./articles/en/pms.json";
import enIrregular from "./articles/en/irregular.json";
import enSpotting from "./articles/en/spotting.json";
import enFatigue from "./articles/en/fatigue.json";
import enClots from "./articles/en/clots.json";
import enExercise from "./articles/en/exercise.json";
import enOvulation from "./articles/en/ovulation.json";
import enFirstPeriodGuide from "./articles/en/firstPeriodGuide.json";
import enHeadaches from "./articles/en/headaches.json";
import enBloodColour from "./articles/en/bloodColour.json";
import enBloodLoss from "./articles/en/bloodLoss.json";
import enCramps from "./articles/en/cramps.json";
import enFloAlternatives from "./articles/en/floAlternatives.json";
import enGettingStarted from "./articles/en/gettingStarted.json";
import enMethods from "./articles/en/methods.json";
import enMoods from "./articles/en/moods.json";
import enPads from "./articles/en/pads.json";
import enPhases from "./articles/en/phases.json";
import enPredictions from "./articles/en/predictions.json";
import enPrivacy from "./articles/en/privacy.json";
import enTracking from "./articles/en/tracking.json";
import frAppleWatch from "./articles/fr/appleWatch.json";
import frLatePeriod from "./articles/fr/latePeriod.json";
import frTampons from "./articles/fr/tampons.json";
import frCups from "./articles/fr/cups.json";
import frDischarge from "./articles/fr/discharge.json";
import frPadTypes from "./articles/fr/padTypes.json";
import frPms from "./articles/fr/pms.json";
import frIrregular from "./articles/fr/irregular.json";
import frSpotting from "./articles/fr/spotting.json";
import frFatigue from "./articles/fr/fatigue.json";
import frClots from "./articles/fr/clots.json";
import frExercise from "./articles/fr/exercise.json";
import frOvulation from "./articles/fr/ovulation.json";
import frFirstPeriodGuide from "./articles/fr/firstPeriodGuide.json";
import frHeadaches from "./articles/fr/headaches.json";
import frBloodColour from "./articles/fr/bloodColour.json";
import frBloodLoss from "./articles/fr/bloodLoss.json";
import frCramps from "./articles/fr/cramps.json";
import frFloAlternatives from "./articles/fr/floAlternatives.json";
import frGettingStarted from "./articles/fr/gettingStarted.json";
import frMethods from "./articles/fr/methods.json";
import frMoods from "./articles/fr/moods.json";
import frPads from "./articles/fr/pads.json";
import frPhases from "./articles/fr/phases.json";
import frPredictions from "./articles/fr/predictions.json";
import frPrivacy from "./articles/fr/privacy.json";
import frTracking from "./articles/fr/tracking.json";
import deAppleWatch from "./articles/de/appleWatch.json";
import deLatePeriod from "./articles/de/latePeriod.json";
import deTampons from "./articles/de/tampons.json";
import deCups from "./articles/de/cups.json";
import deDischarge from "./articles/de/discharge.json";
import dePadTypes from "./articles/de/padTypes.json";
import dePms from "./articles/de/pms.json";
import deIrregular from "./articles/de/irregular.json";
import deSpotting from "./articles/de/spotting.json";
import deFatigue from "./articles/de/fatigue.json";
import deClots from "./articles/de/clots.json";
import deExercise from "./articles/de/exercise.json";
import deOvulation from "./articles/de/ovulation.json";
import deFirstPeriodGuide from "./articles/de/firstPeriodGuide.json";
import deHeadaches from "./articles/de/headaches.json";
import deBloodColour from "./articles/de/bloodColour.json";
import deBloodLoss from "./articles/de/bloodLoss.json";
import deCramps from "./articles/de/cramps.json";
import deFloAlternatives from "./articles/de/floAlternatives.json";
import deGettingStarted from "./articles/de/gettingStarted.json";
import deMethods from "./articles/de/methods.json";
import deMoods from "./articles/de/moods.json";
import dePads from "./articles/de/pads.json";
import dePhases from "./articles/de/phases.json";
import dePredictions from "./articles/de/predictions.json";
import dePrivacy from "./articles/de/privacy.json";
import deTracking from "./articles/de/tracking.json";
import esAppleWatch from "./articles/es/appleWatch.json";
import esLatePeriod from "./articles/es/latePeriod.json";
import esTampons from "./articles/es/tampons.json";
import esCups from "./articles/es/cups.json";
import esDischarge from "./articles/es/discharge.json";
import esPadTypes from "./articles/es/padTypes.json";
import esPms from "./articles/es/pms.json";
import esIrregular from "./articles/es/irregular.json";
import esSpotting from "./articles/es/spotting.json";
import esFatigue from "./articles/es/fatigue.json";
import esClots from "./articles/es/clots.json";
import esExercise from "./articles/es/exercise.json";
import esOvulation from "./articles/es/ovulation.json";
import esFirstPeriodGuide from "./articles/es/firstPeriodGuide.json";
import esHeadaches from "./articles/es/headaches.json";
import esBloodColour from "./articles/es/bloodColour.json";
import esBloodLoss from "./articles/es/bloodLoss.json";
import esCramps from "./articles/es/cramps.json";
import esFloAlternatives from "./articles/es/floAlternatives.json";
import esGettingStarted from "./articles/es/gettingStarted.json";
import esMethods from "./articles/es/methods.json";
import esMoods from "./articles/es/moods.json";
import esPads from "./articles/es/pads.json";
import esPhases from "./articles/es/phases.json";
import esPredictions from "./articles/es/predictions.json";
import esPrivacy from "./articles/es/privacy.json";
import esTracking from "./articles/es/tracking.json";
import ptBRAppleWatch from "./articles/pt-BR/appleWatch.json";
import ptBRLatePeriod from "./articles/pt-BR/latePeriod.json";
import ptBRTampons from "./articles/pt-BR/tampons.json";
import ptBRCups from "./articles/pt-BR/cups.json";
import ptBRDischarge from "./articles/pt-BR/discharge.json";
import ptBRPadTypes from "./articles/pt-BR/padTypes.json";
import ptBRPms from "./articles/pt-BR/pms.json";
import ptBRIrregular from "./articles/pt-BR/irregular.json";
import ptBRSpotting from "./articles/pt-BR/spotting.json";
import ptBRFatigue from "./articles/pt-BR/fatigue.json";
import ptBRClots from "./articles/pt-BR/clots.json";
import ptBRExercise from "./articles/pt-BR/exercise.json";
import ptBROvulation from "./articles/pt-BR/ovulation.json";
import ptBRFirstPeriodGuide from "./articles/pt-BR/firstPeriodGuide.json";
import ptBRHeadaches from "./articles/pt-BR/headaches.json";
import ptBRBloodColour from "./articles/pt-BR/bloodColour.json";
import ptBRBloodLoss from "./articles/pt-BR/bloodLoss.json";
import ptBRCramps from "./articles/pt-BR/cramps.json";
import ptBRFloAlternatives from "./articles/pt-BR/floAlternatives.json";
import ptBRGettingStarted from "./articles/pt-BR/gettingStarted.json";
import ptBRMethods from "./articles/pt-BR/methods.json";
import ptBRMoods from "./articles/pt-BR/moods.json";
import ptBRPads from "./articles/pt-BR/pads.json";
import ptBRPhases from "./articles/pt-BR/phases.json";
import ptBRPredictions from "./articles/pt-BR/predictions.json";
import ptBRPrivacy from "./articles/pt-BR/privacy.json";
import ptBRTracking from "./articles/pt-BR/tracking.json";
import ptPTAppleWatch from "./articles/pt-PT/appleWatch.json";
import ptPTLatePeriod from "./articles/pt-PT/latePeriod.json";
import ptPTTampons from "./articles/pt-PT/tampons.json";
import ptPTCups from "./articles/pt-PT/cups.json";
import ptPTDischarge from "./articles/pt-PT/discharge.json";
import ptPTPadTypes from "./articles/pt-PT/padTypes.json";
import ptPTPms from "./articles/pt-PT/pms.json";
import ptPTIrregular from "./articles/pt-PT/irregular.json";
import ptPTSpotting from "./articles/pt-PT/spotting.json";
import ptPTFatigue from "./articles/pt-PT/fatigue.json";
import ptPTClots from "./articles/pt-PT/clots.json";
import ptPTExercise from "./articles/pt-PT/exercise.json";
import ptPTOvulation from "./articles/pt-PT/ovulation.json";
import ptPTFirstPeriodGuide from "./articles/pt-PT/firstPeriodGuide.json";
import ptPTHeadaches from "./articles/pt-PT/headaches.json";
import ptPTBloodColour from "./articles/pt-PT/bloodColour.json";
import ptPTBloodLoss from "./articles/pt-PT/bloodLoss.json";
import ptPTCramps from "./articles/pt-PT/cramps.json";
import ptPTFloAlternatives from "./articles/pt-PT/floAlternatives.json";
import ptPTGettingStarted from "./articles/pt-PT/gettingStarted.json";
import ptPTMethods from "./articles/pt-PT/methods.json";
import ptPTMoods from "./articles/pt-PT/moods.json";
import ptPTPads from "./articles/pt-PT/pads.json";
import ptPTPhases from "./articles/pt-PT/phases.json";
import ptPTPredictions from "./articles/pt-PT/predictions.json";
import ptPTPrivacy from "./articles/pt-PT/privacy.json";
import ptPTTracking from "./articles/pt-PT/tracking.json";

export type ArticleTable = { caption: string; columns: string[]; rows: string[][] };

export type ArticleLink = { postId: BlogPostId; label: string };
export type ArticleParagraph = string | (string | ArticleLink)[];

export type ArticleSectionCopy = {
  title: string;
  paragraphs?: Record<string, ArticleParagraph>;
  items?: Record<string, string>;
  after?: string;
  note?: string;
  table?: ArticleTable;
};

export type ArticleCopy = {
  title: string;
  description: string;
  imageAlt: string;
  intro: string;
  faq: Record<string, { question: string; answer: string }>;
  sections: Record<string, ArticleSectionCopy>;
};

/**
 * Article prose, one JSON file per article and locale. Interface labels stay in the `Blog`
 * message namespace. Typing the map by `BlogLocale` makes a newly enabled locale fail the
 * type check until every article has a translation.
 */
// JSON imports widen string literals, so validate link IDs before exposing typed article copy.
type ArticleCopyInput = Omit<ArticleCopy, "sections"> & {
  sections: Record<
    string,
    Omit<ArticleSectionCopy, "paragraphs"> & {
      paragraphs?: Record<string, string | (string | { postId: string; label: string })[]>;
    }
  >;
};

const ARTICLE_INPUTS: Record<BlogLocale, Record<BlogPostId, ArticleCopyInput>> = {
  en: {
    appleWatch: enAppleWatch,
    latePeriod: enLatePeriod,
    tampons: enTampons,
    cups: enCups,
    discharge: enDischarge,
    padTypes: enPadTypes,
    pms: enPms,
    irregular: enIrregular,
    spotting: enSpotting,
    fatigue: enFatigue,
    clots: enClots,
    exercise: enExercise,
    ovulation: enOvulation,
    firstPeriodGuide: enFirstPeriodGuide,
    headaches: enHeadaches,
    bloodColour: enBloodColour,
    bloodLoss: enBloodLoss,
    floAlternatives: enFloAlternatives,
    cramps: enCramps,
    gettingStarted: enGettingStarted,
    methods: enMethods,
    moods: enMoods,
    pads: enPads,
    phases: enPhases,
    predictions: enPredictions,
    privacy: enPrivacy,
    tracking: enTracking,
  },
  fr: {
    appleWatch: frAppleWatch,
    latePeriod: frLatePeriod,
    tampons: frTampons,
    cups: frCups,
    discharge: frDischarge,
    padTypes: frPadTypes,
    pms: frPms,
    irregular: frIrregular,
    spotting: frSpotting,
    fatigue: frFatigue,
    clots: frClots,
    exercise: frExercise,
    ovulation: frOvulation,
    firstPeriodGuide: frFirstPeriodGuide,
    headaches: frHeadaches,
    bloodColour: frBloodColour,
    bloodLoss: frBloodLoss,
    floAlternatives: frFloAlternatives,
    cramps: frCramps,
    gettingStarted: frGettingStarted,
    methods: frMethods,
    moods: frMoods,
    pads: frPads,
    phases: frPhases,
    predictions: frPredictions,
    privacy: frPrivacy,
    tracking: frTracking,
  },
  de: {
    appleWatch: deAppleWatch,
    latePeriod: deLatePeriod,
    tampons: deTampons,
    cups: deCups,
    discharge: deDischarge,
    padTypes: dePadTypes,
    pms: dePms,
    irregular: deIrregular,
    spotting: deSpotting,
    fatigue: deFatigue,
    clots: deClots,
    exercise: deExercise,
    ovulation: deOvulation,
    firstPeriodGuide: deFirstPeriodGuide,
    headaches: deHeadaches,
    bloodColour: deBloodColour,
    bloodLoss: deBloodLoss,
    floAlternatives: deFloAlternatives,
    cramps: deCramps,
    gettingStarted: deGettingStarted,
    methods: deMethods,
    moods: deMoods,
    pads: dePads,
    phases: dePhases,
    predictions: dePredictions,
    privacy: dePrivacy,
    tracking: deTracking,
  },
  es: {
    appleWatch: esAppleWatch,
    latePeriod: esLatePeriod,
    tampons: esTampons,
    cups: esCups,
    discharge: esDischarge,
    padTypes: esPadTypes,
    pms: esPms,
    irregular: esIrregular,
    spotting: esSpotting,
    fatigue: esFatigue,
    clots: esClots,
    exercise: esExercise,
    ovulation: esOvulation,
    firstPeriodGuide: esFirstPeriodGuide,
    headaches: esHeadaches,
    bloodColour: esBloodColour,
    bloodLoss: esBloodLoss,
    floAlternatives: esFloAlternatives,
    cramps: esCramps,
    gettingStarted: esGettingStarted,
    methods: esMethods,
    moods: esMoods,
    pads: esPads,
    phases: esPhases,
    predictions: esPredictions,
    privacy: esPrivacy,
    tracking: esTracking,
  },
  "pt-BR": {
    appleWatch: ptBRAppleWatch,
    latePeriod: ptBRLatePeriod,
    tampons: ptBRTampons,
    cups: ptBRCups,
    discharge: ptBRDischarge,
    padTypes: ptBRPadTypes,
    pms: ptBRPms,
    irregular: ptBRIrregular,
    spotting: ptBRSpotting,
    fatigue: ptBRFatigue,
    clots: ptBRClots,
    exercise: ptBRExercise,
    ovulation: ptBROvulation,
    firstPeriodGuide: ptBRFirstPeriodGuide,
    headaches: ptBRHeadaches,
    bloodColour: ptBRBloodColour,
    bloodLoss: ptBRBloodLoss,
    floAlternatives: ptBRFloAlternatives,
    cramps: ptBRCramps,
    gettingStarted: ptBRGettingStarted,
    methods: ptBRMethods,
    moods: ptBRMoods,
    pads: ptBRPads,
    phases: ptBRPhases,
    predictions: ptBRPredictions,
    privacy: ptBRPrivacy,
    tracking: ptBRTracking,
  },
  "pt-PT": {
    appleWatch: ptPTAppleWatch,
    latePeriod: ptPTLatePeriod,
    tampons: ptPTTampons,
    cups: ptPTCups,
    discharge: ptPTDischarge,
    padTypes: ptPTPadTypes,
    pms: ptPTPms,
    irregular: ptPTIrregular,
    spotting: ptPTSpotting,
    fatigue: ptPTFatigue,
    clots: ptPTClots,
    exercise: ptPTExercise,
    ovulation: ptPTOvulation,
    firstPeriodGuide: ptPTFirstPeriodGuide,
    headaches: ptPTHeadaches,
    bloodColour: ptPTBloodColour,
    bloodLoss: ptPTBloodLoss,
    floAlternatives: ptPTFloAlternatives,
    cramps: ptPTCramps,
    gettingStarted: ptPTGettingStarted,
    methods: ptPTMethods,
    moods: ptPTMoods,
    pads: ptPTPads,
    phases: ptPTPhases,
    predictions: ptPTPredictions,
    privacy: ptPTPrivacy,
    tracking: ptPTTracking,
  },
};

export function parseArticleParagraph(paragraph: string | (string | { postId: string; label: string })[]): ArticleParagraph {
  if (typeof paragraph === "string") return paragraph;
  return paragraph.map((part) => {
    if (typeof part === "string") return part;
    const post = BLOG_POSTS.find(({ id }) => id === part.postId);
    if (!post) throw new Error(`Unknown article link target: ${part.postId}`);
    if (!part.label.trim()) throw new Error(`Missing article link label: ${part.postId}`);
    return { postId: post.id, label: part.label };
  });
}

export function articleParagraphText(paragraph: ArticleParagraph): string {
  return typeof paragraph === "string" ? paragraph : paragraph.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

const articleCopyCache = new Map<string, ArticleCopy>();

export function getArticleCopy(post: BlogPost, locale: BlogLocale): ArticleCopy {
  const key = `${locale}/${post.id}`;
  const cached = articleCopyCache.get(key);
  if (cached) return cached;
  const input = ARTICLE_INPUTS[locale][post.id];
  const copy: ArticleCopy = {
    ...input,
    sections: Object.fromEntries(
      Object.entries(input.sections).map(([id, { paragraphs, ...section }]) => [
        id,
        {
          ...section,
          ...(paragraphs
            ? { paragraphs: Object.fromEntries(Object.entries(paragraphs).map(([key, paragraph]) => [key, parseArticleParagraph(paragraph)])) }
            : {}),
        },
      ]),
    ),
  };
  articleCopyCache.set(key, copy);
  return copy;
}

export function getArticleSection(post: BlogPost, id: string, locale: BlogLocale) {
  const section = getArticleCopy(post, locale).sections[id];
  if (!section) throw new Error(`Missing blog section ${locale}/${post.id}.${id}`);
  return section;
}

/** Unique sources in first-cited order. */
export function articleSourceIds(post: BlogPost) {
  return [...new Set(post.sections.flatMap((section) => section.sources ?? []))];
}

const WORDS_PER_MINUTE = 200;
const readingMinutesCache = new Map<string, number>();

/** Counts every visible word, including tables and questions; computed once per article. */
export function articleReadingMinutes(post: BlogPost, locale: BlogLocale) {
  const key = `${locale}/${post.id}`;
  const cached = readingMinutesCache.get(key);
  if (cached) return cached;
  const copy = getArticleCopy(post, locale);
  const text = [
    copy.intro,
    ...Object.values(copy.sections).flatMap((section) => [
      section.title,
      ...Object.values(section.paragraphs ?? {}).map(articleParagraphText),
      ...Object.values(section.items ?? {}),
      section.after ?? "",
      section.note ?? "",
      ...(section.table ? [section.table.caption, ...section.table.columns, ...section.table.rows.flat()] : []),
    ]),
    ...Object.values(copy.faq).flatMap(({ question, answer }) => [question, answer]),
  ].join(" ");
  const minutes = Math.max(1, Math.ceil(text.trim().split(/\s+/).length / WORDS_PER_MINUTE));
  readingMinutesCache.set(key, minutes);
  return minutes;
}
