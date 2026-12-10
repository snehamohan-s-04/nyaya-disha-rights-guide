import {
  curatedLegalUpdates,
  legalUpdateCategories,
  legalUpdateSourceTypes,
  type LegalUpdate,
  type LegalUpdateCategory,
  type LegalUpdateFilter,
} from "@/data/legal-updates";

export interface LegalUpdateSearch {
  q?: string;
  filter?: string;
  category?: string;
  page?: number;
}

export const LEGAL_UPDATES_PAGE_SIZE = 4;
const filters: readonly string[] = ["latest", "supreme-court", "karnataka", "new-laws", "notifications"];

// Optional search fields keep existing navigation links valid.
export function validateLegalUpdateSearch(search: Record<string, unknown>): LegalUpdateSearch {
  return {
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["filter"] === "string" ? { filter: search["filter"] } : {}),
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(typeof search["page"] === "number" && Number.isFinite(search["page"]) ? { page: search["page"] } : {}),
  };
}

export function normalizeLegalUpdateSearch(search: LegalUpdateSearch) {
  const filter = filters.includes(search.filter ?? "") ? search.filter as LegalUpdateFilter : "latest";
  const category = search.category && Object.hasOwn(legalUpdateCategories, search.category)
    ? search.category as LegalUpdateCategory : "all";
  return { q: (search.q ?? "").slice(0, 200), filter, category, page: Math.max(1, Math.floor(search.page ?? 1)) };
}

function validDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))
    && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

export function isPublishableLegalUpdate(update: LegalUpdate): boolean {
  const languagesComplete = [update.headline, update.summary, update.source.publisher, update.jurisdiction]
    .every((value) => value.en.trim().length > 0 && value.kn.trim().length > 0);
  const publicationApproved = update.review.status === "approved" || update.ownerAuthorized === true;
  return publicationApproved && languagesComplete && validDate(update.publishedOn)
    && validDate(update.review.checkedOn) && /^https:\/\//.test(update.source.url)
    && (update.supportingSources ?? []).every((source) => /^https:\/\//.test(source.url));
}

function searchableText(update: LegalUpdate): string {
  return [update.headline, update.summary, update.jurisdiction, update.source.publisher,
    legalUpdateCategories[update.category], legalUpdateSourceTypes[update.source.type]]
    .flatMap((value) => [value.en, value.kn]).join(" ").normalize("NFKC").toLocaleLowerCase();
}

export function selectLegalUpdates(updates: readonly LegalUpdate[], search: LegalUpdateSearch) {
  const normalized = normalizeLegalUpdateSearch(search);
  const terms = normalized.q.trim().normalize("NFKC").toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matching = updates.filter(isPublishableLegalUpdate).filter((update) => {
    const matchesFilter = normalized.filter === "latest"
      || (normalized.filter === "karnataka" ? update.karnataka : update.category === normalized.filter
        || (normalized.filter === "notifications" && update.notificationOn !== undefined));
    return matchesFilter && (normalized.category === "all" || update.category === normalized.category)
      && terms.every((term) => searchableText(update).includes(term));
  }).sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || a.id.localeCompare(b.id));
  const pageCount = Math.max(1, Math.ceil(matching.length / LEGAL_UPDATES_PAGE_SIZE));
  const page = Math.min(normalized.page, pageCount);
  return { ...normalized, page, pageCount, total: matching.length,
    items: matching.slice((page - 1) * LEGAL_UPDATES_PAGE_SIZE, page * LEGAL_UPDATES_PAGE_SIZE) };
}

// Browser-safe curated adapter. A future backend can replace this data source
// without changing the public card, filter or pagination contracts.
export function getLegalUpdates(): readonly LegalUpdate[] {
  return curatedLegalUpdates.filter(isPublishableLegalUpdate);
}

export function formatLegalUpdateDate(date: string, lang: "en" | "kn"): string {
  return new Intl.DateTimeFormat(lang === "kn" ? "kn-IN" : "en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}