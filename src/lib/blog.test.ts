import { describe, expect, it } from "vitest";
import { POSTS, blogWhatsappText, checkBand, getPosts } from "@/i18n/blog";

describe("blog", () => {
  it("has every article in all three languages", () => {
    for (const lang of ["en", "it", "es"] as const) expect(getPosts(lang)).toHaveLength(POSTS.length);
  });
  it("grades the checklist in three bands", () => {
    expect(checkBand(0, 5)).toBe(0);
    expect(checkBand(2, 5)).toBe(0);
    expect(checkBand(3, 5)).toBe(1);
    expect(checkBand(5, 5)).toBe(2);
  });
  it("writes the WhatsApp message in English with the article and score", () => {
    expect(blogWhatsappText("My title", 0, 5)).toBe('Hi Lorenzo, I read "My title" on the Cooverly blog. I\'d like to talk about my project.');
    expect(blogWhatsappText("My title", 3, 5)).toContain("ticked 3/5");
  });
});
