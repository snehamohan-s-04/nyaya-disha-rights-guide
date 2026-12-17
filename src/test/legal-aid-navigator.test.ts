import { describe, expect, it } from "vitest";
import { allTopics, topicGuideDetails } from "@/data/citizen-categories";
import { helplines } from "@/data/content";
import { navigatorSituations, section12Guide } from "@/data/legal-aid-navigator";

describe("Legal Aid Navigator", () => {
  it("has eight distinct bilingual situations using local vector illustrations", () => {
    expect(navigatorSituations).toHaveLength(8);
    expect(new Set(navigatorSituations.map((situation) => situation.id)).size).toBe(8);

    for (const situation of navigatorSituations) {
      for (const value of [situation.title, situation.description, situation.imageAlt]) {
        expect(value.en, situation.id).toBeTruthy();
        expect(value.kn, situation.id).toBeTruthy();
      }
      expect(situation.image, situation.id).toMatch(/^data:image\/svg\+xml,/);
    }
    expect(new Set(navigatorSituations.map((situation) => situation.image)).size).toBe(8);
  });

  it("connects every situation to complete guide data, authorities, documents and helplines", () => {
    for (const situation of navigatorSituations) {
      expect(situation.topicIds.length, situation.id).toBeGreaterThan(0);
      expect(situation.authorities.length, situation.id).toBeGreaterThan(0);
      expect(situation.documents.length, situation.id).toBeGreaterThan(0);
      expect(situation.legalAidHint.en, situation.id).toBeTruthy();
      expect(situation.legalAidHint.kn, situation.id).toBeTruthy();
      expect(situation.helplineNumbers.length, situation.id).toBeGreaterThan(0);

      for (const topicId of situation.topicIds) {
        expect(allTopics.some((topic) => topic.id === topicId), `${situation.id}: ${topicId}`).toBe(
          true,
        );
        const guide = topicGuideDetails[topicId];
        expect(guide, `${situation.id}: ${topicId}`).toBeDefined();
        expect(guide?.resources.length, `${situation.id}: ${topicId}`).toBeGreaterThan(0);
      }
      for (const number of situation.helplineNumbers) {
        expect(helplines.some((helpline) => helpline.number === number), `${situation.id}: ${number}`).toBe(
          true,
        );
      }
    }
  });

  it("retains the Section 12 categories and Karnataka-specific income guidance", () => {
    expect(section12Guide.categories.length).toBeGreaterThan(0);
    expect(section12Guide.income.en).toContain("₹3,00,000");
    expect(section12Guide.income.en).toContain("₹5,00,000");
    expect(section12Guide.income.kn).toContain("₹3,00,000");
    expect(section12Guide.income.kn).toContain("₹5,00,000");
  });
});
