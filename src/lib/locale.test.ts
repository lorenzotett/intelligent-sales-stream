import { describe, expect, test } from "vitest";
import { langOf, localePath, navigationLanguages, stripLang } from "@/lib/locale";

describe("language addresses", () => {
  test("only English and Spanish are direct header choices", () => {
    expect(navigationLanguages()).toEqual(["en", "es"]);
  });
  test("Italian remains available inside the opened menu", () => {
    expect(navigationLanguages(true)).toEqual(["en", "es", "it"]);
  });
  test("English is the default at the root", () => {
    expect(langOf("/")).toBe("en");
    expect(langOf("/method")).toBe("en");
    expect(langOf("/item")).toBe("en");
    expect(langOf("/especial")).toBe("en");
  });
  test("Italian and Spanish are read from the prefix", () => {
    expect(langOf("/it")).toBe("it");
    expect(langOf("/it/blog/what-is-a-venture-builder")).toBe("it");
    expect(langOf("/es/contact?x=1")).toBe("es");
    expect(langOf("/es#quiz")).toBe("es");
  });
  test("the prefix is removed to find the page", () => {
    expect(stripLang("/it")).toBe("/");
    expect(stripLang("/es/method")).toBe("/method");
    expect(stripLang("/about")).toBe("/about");
  });
  test("each page gets one address per language", () => {
    expect(localePath("en", "/")).toBe("/");
    expect(localePath("it", "/")).toBe("/it");
    expect(localePath("es", "/blog")).toBe("/es/blog");
  });
});
