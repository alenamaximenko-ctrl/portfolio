import { describe, expect, it } from "vitest";
import { museumEnglish, MUSEUM_PAGE_IDS } from "./museum";

describe("museum translations", () => {
  it("translates typography overrides and normalises non-breaking spaces", () => {
    expect(museumEnglish("Бесконечные\u00a0очереди")).toBe("Endless queues.");
    expect(museumEnglish("Проблема аудиогидов:")).toBe("Audio guide issues:");
  });
  it("preserves spaces separating rich-text segments", () => {
    expect(museumEnglish("Разработала ")).toBe("Developed a ");
    expect(museumEnglish(" Сравнение выгод unknown ")).toBe(" Сравнение выгод unknown ");
  });
  it("includes the case and all four nested museum pages", () => {
    expect(MUSEUM_PAGE_IDS.size).toBe(5);
    expect(museumEnglish("Выводы по интервью и цитаты респондентов")).toBe("Interview findings and participant quotes");
  });
});