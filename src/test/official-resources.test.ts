import { describe, expect, it } from "vitest";
import evidence from "../../docs/official-resource-evidence.json";
import { allTopics, citizenCategories, topicGuideDetails } from "@/data/citizen-categories";
import { helplines, officialResources } from "@/data/content";
import { verifiedResources, reviewResources } from "@/data/official-resource-links";

describe("site-wide audited official resources", () => {
  it("covers all eight categories and every existing topic, including traffic", () => {
    expect(citizenCategories).toHaveLength(8);
    expect(allTopics).toHaveLength(15);
    expect(Object.keys(topicGuideDetails).sort()).toEqual(
      allTopics.map((topic) => topic.id).sort(),
    );
    for (const topic of allTopics) {
      expect(
        topicGuideDetails[topic.id]?.resources.some((resource) => resource.url),
        topic.id,
      ).toBe(true);
    }
  });

  it("exposes only destinations with successful live-test evidence", () => {
    const verifiedUrls = new Set(Object.values(evidence.verified).map((item) => item.url));
    expect(verifiedUrls.size).toBe(33);
    const displayedUrls = [
      ...Object.values(topicGuideDetails).flatMap((guide) =>
        guide.resources.map((resource) => resource.url),
      ),
      ...officialResources.map((resource) => resource.url),
      ...helplines.map((helpline) => helpline.website),
    ].filter((url): url is string => typeof url === "string");
    for (const url of displayedUrls) {
      expect(verifiedUrls.has(url), url).toBe(true);
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toContain("indiacode.nic.in");
    }
    for (const item of Object.values(evidence.verified)) {
      expect(item.status).toBe(200);
      expect(item.checkedAt).toBe("2026-12-06");
      expect(item.expectedContent.length).toBeGreaterThan(0);
    }
  });

  it("never turns an unverified candidate into a clickable URL", () => {
    expect(Object.keys(reviewResources)).toHaveLength(7);
    for (const resource of Object.values(reviewResources)) {
      expect("url" in resource).toBe(false);
      expect(resource.review.en.length).toBeGreaterThan(0);
      expect(resource.review.kn.length).toBeGreaterThan(0);
    }
    expect(helplines.find((line) => line.number === "112")?.website).toBeUndefined();
    expect(helplines.find((line) => line.number === "1930")?.website).toBeUndefined();
    expect(helplines.find((line) => line.number === "1098")?.website).toBe(
      "https://wcd.gov.in/offerings/mission-vatsalya-scheme",
    );
  });

  it("includes POCSO, juvenile justice, child labour, education and 1098 for children", () => {
    const urls = topicGuideDetails["child-safety"]?.resources.map((resource) => resource.url);
    expect(urls).toContain("https://www.ncpcr.gov.in/public/pocso");
    expect(urls).toContain("https://cara.wcd.gov.in/pdf/jj%20act%202015.pdf");
    expect(urls).toContain(
      "https://www.labour.gov.in/static/uploads/2025/06/2e8a5a3a8a785a9a96569af94290aee7.pdf",
    );
    expect(urls).toContain("https://wcd.gov.in/offerings/mission-vatsalya-scheme");
    expect(urls).toContain(verifiedResources.rte.url);
  });

  it("covers women's protections, worker safety and current maternity resources", () => {
    const women = topicGuideDetails["women"]?.resources.map((resource) => resource.url);
    expect(women).toContain(verifiedResources.posh.url);
    expect(women).toContain(verifiedResources.dv.url);
    expect(women).toContain(
      "https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf",
    );
    const workplace = topicGuideDetails["workplace"]?.resources.map((resource) => resource.url);
    expect(workplace).toContain(verifiedResources.wages.url);
    expect(workplace).toContain(verifiedResources.osh.url);
    expect(workplace).toContain(verifiedResources.compliance.url);
  });

  it("covers senior welfare, farmer support and business payment/compliance resources", () => {
    expect(topicGuideDetails["senior-support"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.senior.url,
    );
    expect(topicGuideDetails["senior-support"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.seniorSupport.url,
    );
    expect(topicGuideDetails["farmer-rights"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.ppv.url,
    );
    expect(topicGuideDetails["farmer-rights"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.pmKisan.url,
    );
    expect(topicGuideDetails["msme-payment"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.msme.url,
    );
    expect(topicGuideDetails["msme-payment"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.compliance.url,
    );
    expect(topicGuideDetails["msme-payment"]?.resources.map((r) => r.url)).toContain(
      verifiedResources.consumerHelp.url,
    );
  });
});
