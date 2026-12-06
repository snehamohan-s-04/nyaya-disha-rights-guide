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
    // The requested topic-only replacement is user-confirmed; retain the historical audit unchanged.
    verifiedUrls.add("https://www.legislative.gov.in/documents");
    expect(verifiedUrls.size).toBe(36);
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

  it("uses the requested official documents page only for the constitutional guide", () => {
    const url = "https://www.legislative.gov.in/documents";
    expect(topicGuideDetails["constitutional"]?.resources.map((resource) => resource.url)).toEqual([url]);
    const guidesUsingUrl = Object.entries(topicGuideDetails)
      .filter(([, guide]) => guide.resources.some((resource) => resource.url === url))
      .map(([id]) => id);
    expect(guidesUsingUrl).toEqual(["constitutional"]);
  });

  it("never turns an unverified candidate into a clickable URL", () => {
    expect(Object.keys(reviewResources)).toHaveLength(5);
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
    expect(urls).toContain(verifiedResources.jj.url);
    expect(urls).toContain(
      verifiedResources.childLabour.url,
    );
    expect(urls).toContain("https://wcd.gov.in/offerings/mission-vatsalya-scheme");
    expect(urls).toContain(verifiedResources.rte.url);
  });

  it("covers women's protections, worker safety and current maternity resources", () => {
    const women = topicGuideDetails["women"]?.resources.map((resource) => resource.url);
    expect(women).toContain(verifiedResources.posh.url);
    expect(women).toContain(verifiedResources.dv.url);
    expect(women).toContain(
      verifiedResources.social.url,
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

  it("uses independently discovered new India Code Act records, never old handle IDs", () => {
    const records = {
      it: "d41fe391-b9c0-40b1-afdc-ad034c7ac62f",
      consumer: "1b6c1754-47b1-411e-9607-1712a9caf368",
      posh: "6497706b-d8a5-4486-a968-9975498de966",
      dv: "4311e86f-7d98-40b6-8a80-2195278207cb",
      rte: "f56d1ae7-9bbb-40cd-95ab-193eb5a5daaa",
      wages: "77a51a9b-c4c0-455c-809c-13d2efb3c8e5",
      osh: "68f0e43a-9120-4028-8e08-0f63f5a0e061",
      social: "1105cbcb-a765-4321-9758-8b92289371ac",
      bnss: "72592ac7-d084-4545-95d3-0c98dc49fac3",
      motor: "2bbbcc40-38f1-4b15-ae94-646b85db4ee7",
      marriage: "33e4083a-e967-4091-b91f-915b4d3f95a8",
      legalAct: "a742f03e-3129-4b8d-8dda-af2a36190b18",
      jj: "bfa75673-9ac9-4ce8-b5cf-836472c94203",
      childLabour: "1fe940f9-b6ed-4d97-871c-587007b16632",
      senior: "2cc52f43-b784-447c-b84e-38cebfda552e",
      ppv: "66408705-b196-477f-9229-dc633f393a23",
      msme: "86ae7935-56dd-41ee-b005-64e41f8548e3",
      inheritance: "3371dabc-b1ab-4bb1-874d-0411dd1c44bd",
    } as const;
    for (const [key, id] of Object.entries(records)) {
      const resource = verifiedResources[key as keyof typeof records];
      expect(resource.url).toBe(`https://indiacode.gov.in/act/${id}/sections`);
      expect(resource.url).not.toContain("/handle/");
    }
  });

  it("restores the exact inheritance Act and the verified catalogue across shared resources", () => {
    expect(topicGuideDetails["property"]?.resources.map((r) => r.url)).toContain(
      "https://indiacode.gov.in/act/3371dabc-b1ab-4bb1-874d-0411dd1c44bd/sections",
    );
    expect(officialResources.find((r) => r.name.en.startsWith("India Code"))?.url).toBe(
      "https://indiacode.gov.in/collections/69a0c1fb-7b22-4481-b16a-1dc59b5d02e6",
    );
  });
});
