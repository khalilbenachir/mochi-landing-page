/**
 * Healthcare professionals who have reviewed Mochi guides. Only add someone who has agreed to be named
 * and has actually reviewed the article: the byline, JSON-LD `reviewedBy` and the editorial policy all
 * change as soon as one post references a reviewer here. Articles stay attributed to Mochi as publisher.
 */
export type MedicalReviewer = {
  /** Name exactly as the reviewer wants it shown, e.g. "Dr Jane Doe". */
  name: string;
  /** Qualification shown after the name, e.g. "MD, gynaecologist" or "Registered midwife". */
  credentials: string;
  /** Public page that verifies the credentials (professional register, clinic profile). Optional. */
  url?: string;
};

export const MEDICAL_REVIEWERS: Readonly<Record<string, MedicalReviewer>> = {};

/** A completed medical review of one guide. `reviewedAt` is the date the reviewer approved this version. */
export type PostReview = {
  reviewerId: string;
  /** YYYY-MM-DD. Must be on or after the post's last substantive update. */
  reviewedAt: string;
};

export function reviewerFor(review: PostReview | undefined): MedicalReviewer | undefined {
  return review ? MEDICAL_REVIEWERS[review.reviewerId] : undefined;
}
