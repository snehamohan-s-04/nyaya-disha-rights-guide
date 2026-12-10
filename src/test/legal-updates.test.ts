import { describe, expect, it } from "vitest";
import candidateData from "../../.lovable/reviews/legal-update-candidates.json";
import { curatedLegalUpdates, type LegalUpdate } from "@/data/legal-updates";
import { getLegalUpdates, isPublishableLegalUpdate, normalizeLegalUpdateSearch, selectLegalUpdates, validateLegalUpdateSearch } from "@/lib/legal-updates";

// Genuine research candidates, approved only in this isolated test fixture.
// These fixtures never populate the app's curated published data.
const pending = candidateData as LegalUpdate[];
const approved: LegalUpdate[] = pending.map((update) => ({ ...update, review: { ...update.review, status: "approved" } }));

describe("curated Legal Updates", () => {
  it("publishes exactly the five owner-authorized candidates without changing their content or review status", () => {
    expect(curatedLegalUpdates.map(({ ownerAuthorized, ...update }) => update)).toEqual(pending);
    expect(curatedLegalUpdates.every((update) => update.ownerAuthorized === true)).toBe(true);
    expect(curatedLegalUpdates.every((update) => update.review.status === "pending")).toBe(true);
    expect(getLegalUpdates().map((update) => update.id)).toEqual(pending.map((update) => update.id));
  });

  it("makes all five public records available through Latest and their relevant filters", () => {
    expect(selectLegalUpdates(curatedLegalUpdates, { filter: "latest" }).total).toBe(5);
    expect(selectLegalUpdates(curatedLegalUpdates, { filter: "supreme-court" }).items.map((update) => update.id)).toEqual(["supreme-court-digital-access-2025"]);
    expect(selectLegalUpdates(curatedLegalUpdates, { filter: "karnataka" }).total).toBe(2);
    expect(selectLegalUpdates(curatedLegalUpdates, { filter: "new-laws" }).items.map((update) => update.id)).toEqual(["four-labour-codes-announcement-2025"]);
    expect(selectLegalUpdates(curatedLegalUpdates, { filter: "notifications" }).items.map((update) => update.id)).toEqual(["karnataka-fourth-lok-adalat-2026"]);
  });

  it("excludes every private candidate without review approval or owner authorization", () => {
    expect(pending).toHaveLength(5);
    expect(selectLegalUpdates(pending, {}).total).toBe(0);
    expect(selectLegalUpdates(approved, {}).total).toBe(5);
  });

  it("preserves the specified source corrections while candidates remain pending", () => {
    const lokAdalat = pending.find((item) => item.id === "karnataka-fourth-lok-adalat-2026");
    expect(lokAdalat?.headline.en).toContain("12 December 2026");
    expect(lokAdalat?.headline.en).not.toContain("12.02.2026");
    expect(lokAdalat?.source.url).toBe("https://cdnbbsr.s3waas.gov.in/s38182fa34e3615c643a9dddca59ab80f9/uploads/2026/10/202610271340383456.pdf");

    const labourCodes = pending.find((item) => item.id === "four-labour-codes-announcement-2025");
    expect(labourCodes?.source.url).toBe("https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463");

    const digitalAccess = pending.find((item) => item.id === "supreme-court-digital-access-2025");
    expect(digitalAccess?.source.url).toContain("thehindu.com/");
    expect(digitalAccess?.supportingSources?.[0]?.url).toContain("sci.gov.in/sci-get-pdf/");
    expect(pending.every((item) => item.review.status === "pending")).toBe(true);
  });

  it("orders Latest by original publication date, not source check date", () => {
    expect(selectLegalUpdates(approved, {}).items.map((item) => item.id)).toEqual([
      "karnataka-fourth-lok-adalat-2026", "karnataka-public-safety-report-2026",
      "jan-vishwas-bill-explainer-2026", "four-labour-codes-announcement-2025",
    ]);
    const sc = approved.find((item) => item.id === "supreme-court-digital-access-2025");
    expect(sc?.publishedOn).toBe("2025-04-30");
    expect(selectLegalUpdates(approved, { page: 2 }).items.map((item) => item.id)).toEqual(["supreme-court-digital-access-2025"]);
  });

  it("keeps Karnataka independent of development category", () => {
    expect(selectLegalUpdates(approved, { filter: "karnataka" }).total).toBe(2);
    expect(selectLegalUpdates(approved, { filter: "karnataka", category: "high-court" }).items.map((item) => item.id)).toEqual(["karnataka-public-safety-report-2026"]);
    expect(selectLegalUpdates(approved, { filter: "karnataka", category: "supreme-court" }).total).toBe(0);
  });

  it("filters Supreme Court decisions", () => {
    expect(selectLegalUpdates(approved, { filter: "supreme-court" }).items.map((item) => item.id)).toEqual(["supreme-court-digital-access-2025"]);
  });

  it("does not classify the dated bill explainer as an enacted new law", () => {
    expect(selectLegalUpdates(approved, { filter: "new-laws" }).items.map((item) => item.id)).toEqual(["four-labour-codes-announcement-2025"]);
  });

  it("includes a legal-aid notification in Notifications", () => {
    const result = selectLegalUpdates(approved, { filter: "notifications" });
    expect(result.items.map((item) => item.id)).toEqual(["karnataka-fourth-lok-adalat-2026"]);
    expect(result.items[0]?.publishedOn).toBe("2026-10-27");
    expect(result.items[0]?.notificationOn).toBe("2026-10-01");
  });

  it("searches both languages, publisher, summary and category", () => {
    expect(selectLegalUpdates(approved, { q: "  KYC  " }).items.map((item) => item.id)).toEqual(["supreme-court-digital-access-2025"]);
    expect(selectLegalUpdates(approved, { q: "ಕಾರ್ಮಿಕ" }).total).toBe(2);
    expect(selectLegalUpdates(approved, { q: "BAR & BENCH" }).items.map((item) => item.id)).toEqual(["karnataka-public-safety-report-2026"]);
    expect(selectLegalUpdates(approved, { q: "High Court" }).items.map((item) => item.id)).toEqual(["karnataka-public-safety-report-2026"]);
    expect(selectLegalUpdates(approved, { q: "unmatched-term" }).total).toBe(0);
  });

  it("paginates four records and clamps pages to the available results", () => {
    const first = selectLegalUpdates(approved, {});
    expect(first.items).toHaveLength(4);
    expect(first.pageCount).toBe(2);
    expect(selectLegalUpdates(approved, { page: 999 }).page).toBe(2);
    expect(selectLegalUpdates(approved, { page: -3 }).page).toBe(1);
    expect(selectLegalUpdates(approved, { page: 2, filter: "karnataka" }).page).toBe(1);
  });

  it("validates URL search types without requiring parameters on existing links", () => {
    expect(validateLegalUpdateSearch({ q: [], page: Infinity, category: 2, filter: false })).toEqual({});
    expect(normalizeLegalUpdateSearch({ filter: "unknown", category: "__proto__", page: -2 })).toEqual({ q: "", filter: "latest", category: "all", page: 1 });
    expect(validateLegalUpdateSearch({ q: "KYC", filter: "karnataka", category: "high-court", page: 2 })).toEqual({ q: "KYC", filter: "karnataka", category: "high-court", page: 2 });
  });

  it("withholds incomplete translations, impossible dates and non-HTTPS source links", () => {
    const update = approved[0];
    if (!update) throw new Error("Missing genuine notification fixture");
    expect(isPublishableLegalUpdate({ ...update, headline: { ...update.headline, kn: "" } })).toBe(false);
    expect(isPublishableLegalUpdate({ ...update, publishedOn: "2026-02-30" })).toBe(false);
    expect(isPublishableLegalUpdate({ ...update, source: { ...update.source, url: "javascript:alert(1)" } })).toBe(false);
  });
});