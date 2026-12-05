import { describe, expect, it } from "vitest";
import { BLOG_POSTS, HAS_MEDICAL_REVIEW, postModifiedAt } from "./catalog";
import { MEDICAL_REVIEWERS, reviewerFor } from "./reviewers";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("medical reviewers", () => {
  it("names every reviewer with credentials and an https profile when one is given", () => {
    for (const [id, reviewer] of Object.entries(MEDICAL_REVIEWERS)) {
      expect(reviewer.name.trim(), id).toBeTruthy();
      expect(reviewer.credentials.trim(), id).toBeTruthy();
      if (reviewer.url) expect(reviewer.url, id).toMatch(/^https:\/\//);
    }
  });

  it("only cites known reviewers, on a real date no earlier than the version they reviewed", () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const post of BLOG_POSTS) {
      if (!post.review) continue;
      expect(reviewerFor(post.review), `${post.id} → ${post.review.reviewerId}`).toBeDefined();
      expect(post.review.reviewedAt, post.id).toMatch(ISO_DATE);
      expect(Number.isNaN(Date.parse(post.review.reviewedAt)), post.id).toBe(false);
      expect(post.review.reviewedAt >= postModifiedAt(post), `${post.id} was updated after its review`).toBe(true);
      expect(post.review.reviewedAt <= today, `${post.id} review is dated in the future`).toBe(true);
    }
  });

  it("switches the editorial policy wording exactly when a review exists", () => {
    expect(HAS_MEDICAL_REVIEW).toBe(BLOG_POSTS.some((post) => post.review));
  });
});
