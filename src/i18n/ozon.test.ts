import { describe, expect, it } from "vitest";
import { ozonSections } from "@/data/ozonCase";
import { ozonSectionsEn } from "@/i18n/ozon";

describe("Ozon English copy", () => {
  it("translates every copy field while preserving structure and media", () => {
    expect(ozonSectionsEn).toHaveLength(ozonSections.length);
    ozonSectionsEn.forEach((section, i) => {
      expect(section).toHaveLength(ozonSections[i].length);
      section.forEach((node, j) => {
        const original = ozonSections[i][j];
        for (const key of ["kind", "id", "src", "currentSrc", "webmSrc", "poster"] as const) {
          expect(node[key]).toBe(original[key]);
        }
        expect(JSON.stringify(node)).not.toMatch(/[А-Яа-яЁё]/);
      });
    });
  });
  it("retains the contest result and evaluation limitations", () => {
    const text = JSON.stringify(ozonSectionsEn);
    expect(text).toContain("2nd place");
    expect(text).toContain("71.3%");
    expect(text).toContain("The solution was not launched");
    expect(text).toContain("control group");
  });
});