import type { Bilingual } from "@/lib/i18n";

export const legalUpdateCategories = {
  "supreme-court": { en: "Supreme Court", kn: "ಸುಪ್ರೀಂ ಕೋರ್ಟ್" },
  "high-court": { en: "High Court decisions", kn: "ಹೈಕೋರ್ಟ್ ತೀರ್ಪುಗಳು" },
  "new-laws": { en: "New laws & amendments", kn: "ಹೊಸ ಕಾನೂನುಗಳು ಮತ್ತು ತಿದ್ದುಪಡಿಗಳು" },
  notifications: { en: "Notifications", kn: "ಅಧಿಸೂಚನೆಗಳು" },
  "legal-aid": { en: "Legal aid", kn: "ಕಾನೂನು ನೆರವು" },
  "citizen-news": { en: "Citizen-related news", kn: "ನಾಗರಿಕರಿಗೆ ಸಂಬಂಧಿಸಿದ ಸುದ್ದಿ" },
} satisfies Record<string, Bilingual>;

export type LegalUpdateCategory = keyof typeof legalUpdateCategories;
export type LegalUpdateFilter = "latest" | "supreme-court" | "karnataka" | "new-laws" | "notifications";

export const legalUpdateSourceTypes = {
  "official-document": { en: "Official legal document", kn: "ಅಧಿಕೃತ ಕಾನೂನು ದಾಖಲೆ" },
  "official-announcement": { en: "Official announcement", kn: "ಅಧಿಕೃತ ಪ್ರಕಟಣೆ" },
  "news-report": { en: "News report", kn: "ಸುದ್ದಿ ವರದಿ" },
} satisfies Record<string, Bilingual>;

export interface LegalUpdateSource {
  publisher: Bilingual;
  url: string;
  type: keyof typeof legalUpdateSourceTypes;
}

export interface LegalUpdate {
  id: string;
  headline: Bilingual;
  summary: Bilingual;
  category: LegalUpdateCategory;
  jurisdiction: Bilingual;
  karnataka: boolean;
  publishedOn: string;
  decisionOn?: string;
  notificationOn?: string;
  effectiveOn?: string;
  source: LegalUpdateSource;
  supportingSources?: readonly LegalUpdateSource[];
  review: { status: "pending" | "approved"; checkedOn: string };
}

// Only human-approved entries belong here. Candidate copy and evidence live
// outside src in .lovable/reviews, never in the public application bundle.
export const curatedLegalUpdates: readonly LegalUpdate[] = [];

export const legalUpdateCopy = {
  intro: { en: "Legal developments across India and Karnataka", kn: "ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಕಾನೂನು ಬೆಳವಣಿಗೆಗಳು" },
  latest: { en: "Latest", kn: "ಇತ್ತೀಚಿನವು" },
  karnataka: { en: "Karnataka", kn: "ಕರ್ನಾಟಕ" },
  newLaws: { en: "New Laws", kn: "ಹೊಸ ಕಾನೂನುಗಳು" },
  search: { en: "Search legal updates", kn: "ಕಾನೂನು ನವೀಕರಣಗಳನ್ನು ಹುಡುಕಿ" },
  searchPlaceholder: { en: "Search headlines, sources or topics…", kn: "ಶೀರ್ಷಿಕೆ, ಮೂಲ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ…" },
  category: { en: "Category", kn: "ವರ್ಗ" },
  allCategories: { en: "All categories", kn: "ಎಲ್ಲಾ ವರ್ಗಗಳು" },
  clear: { en: "Clear filters", kn: "ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ" },
  emptyTitle: { en: "No published updates yet", kn: "ಇನ್ನೂ ನವೀಕರಣಗಳನ್ನು ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ" },
  emptyBody: { en: "Updates awaiting human verification are not published.", kn: "ಮಾನವ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿರುವ ನವೀಕರಣಗಳನ್ನು ಪ್ರಕಟಿಸಲಾಗುವುದಿಲ್ಲ." },
  noResults: { en: "No matching updates", kn: "ಹೊಂದುವ ನವೀಕರಣಗಳು ಇಲ್ಲ" },
  noResultsBody: { en: "No published updates match your search and filters.", kn: "ನಿಮ್ಮ ಹುಡುಕಾಟ ಮತ್ತು ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದುವ ಪ್ರಕಟಿತ ನವೀಕರಣಗಳು ಇಲ್ಲ." },
  publicationDate: { en: "Published", kn: "ಪ್ರಕಟಿತ ದಿನಾಂಕ" },
  decisionDate: { en: "Decision", kn: "ತೀರ್ಪಿನ ದಿನಾಂಕ" },
  notificationDate: { en: "Notification", kn: "ಅಧಿಸೂಚನೆಯ ದಿನಾಂಕ" },
  effectiveDate: { en: "Effective", kn: "ಜಾರಿಗೆ ಬಂದ ದಿನಾಂಕ" },
  verifiedDate: { en: "Source checked", kn: "ಮೂಲ ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ" },
  original: { en: "Original source", kn: "ಮೂಲ ದಾಖಲೆ / ವರದಿ" },
  supporting: { en: "Supporting source", kn: "ಪೂರಕ ಮೂಲ" },
  source: { en: "Source", kn: "ಮೂಲ" },
  updates: { en: "updates", kn: "ನವೀಕರಣಗಳು" },
  page: { en: "Page", kn: "ಪುಟ" },
  of: { en: "of", kn: "/" },
  previous: { en: "Previous page", kn: "ಹಿಂದಿನ ಪುಟ" },
  next: { en: "Next page", kn: "ಮುಂದಿನ ಪುಟ" },
  filters: { en: "Filter legal updates", kn: "ಕಾನೂನು ನವೀಕರಣಗಳ ಫಿಲ್ಟರ್‌ಗಳು" },
  clearSearch: { en: "Clear search", kn: "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ" },
  disclaimer: { en: "General legal awareness, not individual legal advice. Refer to the original source for the full text and its scope.", kn: "ಇದು ಸಾಮಾನ್ಯ ಕಾನೂನು ಜಾಗೃತಿ ಮಾಹಿತಿ; ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ. ಸಂಪೂರ್ಣ ಪಠ್ಯ ಮತ್ತು ಅದರ ವ್ಯಾಪ್ತಿಗಾಗಿ ಮೂಲ ದಾಖಲೆ ಅಥವಾ ವರದಿಯನ್ನು ನೋಡಿ." },
} satisfies Record<string, Bilingual>;