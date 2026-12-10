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
  // Explicit owner permission to publish without changing independent review status.
  ownerAuthorized?: boolean;
  review: { status: "pending" | "approved"; checkedOn: string };
}

// Public entries require human review approval or explicit owner authorization.
// Owner authorization publishes the existing record without claiming review approval.
// Other candidate copy and evidence stay outside src in .lovable/reviews.
export const curatedLegalUpdates: readonly LegalUpdate[] = [
  {
    id: "karnataka-fourth-lok-adalat-2026",
    headline: {
      en: "Karnataka notice schedules the fourth National Lok Adalat for 12 December 2026",
      kn: "ಕರ್ನಾಟಕದ ಅಧಿಸೂಚನೆ: ನಾಲ್ಕನೇ ರಾಷ್ಟ್ರೀಯ ಲೋಕ ಅದಾಲತ್ 12 ಡಿಸೆಂಬರ್ 2026ಕ್ಕೆ ನಿಗದಿ",
    },
    summary: {
      en: "KSLSA’s letter dated 1 October 2026 directs legal services bodies across Karnataka to organise the fourth National Lok Adalat on 12 December 2026. It identifies eligible pre-litigation and pending matters, including money recovery, labour disputes, maintenance and compoundable offences, subject to its instructions. The website lists the document on 27 October. Citizens should contact their District or Taluk Legal Services Authority about their particular matter; the notice does not guarantee a settlement.",
      kn: "1 ಅಕ್ಟೋಬರ್ 2026ರ KSLSA ಪತ್ರವು ಕರ್ನಾಟಕದ ಕಾನೂನು ಸೇವಾ ಸಂಸ್ಥೆಗಳಿಗೆ ನಾಲ್ಕನೇ ರಾಷ್ಟ್ರೀಯ ಲೋಕ ಅದಾಲತ್ ಅನ್ನು 12 ಡಿಸೆಂಬರ್ 2026ರಂದು ಆಯೋಜಿಸಲು ಸೂಚಿಸುತ್ತದೆ. ಹಣ ವಸೂಲಿ, ಕಾರ್ಮಿಕ ವಿವಾದಗಳು, ಜೀವನಾಂಶ ಮತ್ತು ರಾಜಿ ಮಾಡಬಹುದಾದ ಅಪರಾಧಗಳು ಸೇರಿದಂತೆ ಅರ್ಹ ವ್ಯಾಜ್ಯಪೂರ್ವ ಹಾಗೂ ಬಾಕಿ ಪ್ರಕರಣಗಳನ್ನು ಸೂಚನೆಗಳಿಗೆ ಒಳಪಟ್ಟು ಪರಿಗಣಿಸಬಹುದು. ಜಾಲತಾಣದಲ್ಲಿ ದಾಖಲೆ 27 ಅಕ್ಟೋಬರ್ ದಿನಾಂಕದೊಂದಿಗೆ ಪಟ್ಟಿಯಾಗಿದೆ. ತಮ್ಮ ಪ್ರಕರಣದ ಬಗ್ಗೆ ನಾಗರಿಕರು ಜಿಲ್ಲಾ ಅಥವಾ ತಾಲೂಕು ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರವನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು; ಈ ಸೂಚನೆ ರಾಜಿ ಇತ್ಯರ್ಥದ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.",
    },
    category: "legal-aid",
    jurisdiction: { en: "Karnataka", kn: "ಕರ್ನಾಟಕ" },
    karnataka: true,
    publishedOn: "2026-10-27",
    notificationOn: "2026-10-01",
    source: {
      publisher: {
        en: "Karnataka State Legal Services Authority",
        kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ",
      },
      url: "https://cdnbbsr.s3waas.gov.in/s38182fa34e3615c643a9dddca59ab80f9/uploads/2026/10/202610271340383456.pdf",
      type: "official-document",
    },
    ownerAuthorized: true,
    review: { status: "pending", checkedOn: "2026-12-07" },
  },
  {
    id: "karnataka-public-safety-report-2026",
    headline: {
      en: "Karnataka High Court public-safety ruling reported after a Bengaluru tree-branch injury",
      kn: "ಬೆಂಗಳೂರು ಮರದ ಕೊಂಬೆ ಬಿದ್ದು ಗಾಯವಾದ ಪ್ರಕರಣದಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆಯ ಕುರಿತು ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ನಿರ್ಧಾರದ ವರದಿ",
    },
    summary: {
      en: "Bar & Bench reports that the Karnataka High Court directed civic authorities to compensate a Bengaluru resident who suffered permanent paraplegia after a tree branch fell on a public road. The report says the court examined the civic body’s duty despite the tree standing on private premises and called for coordinated recording, assessment and action on reported hazards. This is attributed news reporting about Chandan G v. State of Karnataka, not an assurance that every similar claim will succeed.",
      kn: "ಸಾರ್ವಜನಿಕ ರಸ್ತೆಯಲ್ಲಿ ಮರದ ಕೊಂಬೆ ಬಿದ್ದು ಶಾಶ್ವತ ಪಾರಾಪ್ಲೀಜಿಯಾಗೆ ಒಳಗಾದ ಬೆಂಗಳೂರು ನಿವಾಸಿಗೆ ಪರಿಹಾರ ನೀಡುವಂತೆ ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ನಗರಾಡಳಿತಕ್ಕೆ ಸೂಚಿಸಿದೆ ಎಂದು Bar & Bench ವರದಿ ಮಾಡಿದೆ. ಮರ ಖಾಸಗಿ ಆವರಣದಲ್ಲಿದ್ದರೂ ನಗರಾಡಳಿತದ ಕರ್ತವ್ಯವನ್ನು ನ್ಯಾಯಾಲಯ ಪರಿಶೀಲಿಸಿ, ಅಪಾಯಗಳ ದಾಖಲಾತಿ, ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಕ್ರಮಕ್ಕೆ ಸಮನ್ವಯ ವ್ಯವಸ್ಥೆ ಬೇಕೆಂದು ತಿಳಿಸಿದೆ ಎಂಬುದು ವರದಿಯ ಸಾರಾಂಶ. ಇದು Chandan G v. State of Karnataka ಪ್ರಕರಣದ ಕುರಿತು ಮೂಲಕ್ಕೆ ಉಲ್ಲೇಖಿಸಿದ ಸುದ್ದಿ ವರದಿ; ಇಂತಹ ಪ್ರತಿಯೊಂದು ಪರಿಹಾರ ಬೇಡಿಕೆಯೂ ಯಶಸ್ವಿಯಾಗುತ್ತದೆ ಎಂಬ ಖಾತರಿಯಲ್ಲ.",
    },
    category: "high-court",
    jurisdiction: { en: "Karnataka High Court", kn: "ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್" },
    karnataka: true,
    publishedOn: "2026-09-29",
    source: {
      publisher: { en: "Bar & Bench", kn: "Bar & Bench" },
      url: "https://www.barandbench.com/news/litigation/karnataka-high-court-grants-277-crore-to-man-paralysed-after-tree-branch-fell-on-him-calls-for-use-of-ai-to-identify-hazards",
      type: "news-report",
    },
    ownerAuthorized: true,
    review: { status: "pending", checkedOn: "2026-12-07" },
  },
  {
    id: "jan-vishwas-bill-explainer-2026",
    headline: {
      en: "PIB explains proposed compliance reforms in the Jan Vishwas Bill, 2026",
      kn: "ಜನ ವಿಶ್ವಾಸ ಮಸೂದೆ, 2026ರ ಪ್ರಸ್ತಾವಿತ ಅನುಸರಣೆ ಸುಧಾರಣೆಗಳನ್ನು PIB ವಿವರಿಸಿದೆ",
    },
    summary: {
      en: "A PIB backgrounder published on 4 April 2026 describes the Jan Vishwas (Amendment of Provisions) Bill, 2026 and its proposed changes across 79 Central Acts. It discusses replacing criminal penalties for minor procedural lapses with civil or administrative mechanisms, alongside graduated enforcement. This entry records what that dated government explainer says about a bill; it does not establish that every proposed change is enacted or currently effective. Check the applicable enacted text and commencement notification before relying on a provision.",
      kn: "4 ಏಪ್ರಿಲ್ 2026ರಂದು ಪ್ರಕಟವಾದ PIB ಹಿನ್ನೆಲೆ ಮಾಹಿತಿಯು ಜನ ವಿಶ್ವಾಸ (ವಿಧಿಗಳ ತಿದ್ದುಪಡಿ) ಮಸೂದೆ, 2026 ಮತ್ತು 79 ಕೇಂದ್ರ ಕಾಯ್ದೆಗಳಲ್ಲಿನ ಪ್ರಸ್ತಾವಿತ ಬದಲಾವಣೆಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ. ಸಣ್ಣ ಪ್ರಕ್ರಿಯಾತ್ಮಕ ಲೋಪಗಳಿಗೆ ಕ್ರಿಮಿನಲ್ ಶಿಕ್ಷೆಯ ಬದಲು ನಾಗರಿಕ ದಂಡ ಅಥವಾ ಆಡಳಿತಾತ್ಮಕ ಕ್ರಮಗಳು ಮತ್ತು ಹಂತ ಹಂತದ ಜಾರಿ ಕ್ರಮಗಳನ್ನು ಇದು ಚರ್ಚಿಸುತ್ತದೆ. ಈ ನವೀಕರಣ ಆ ದಿನಾಂಕದ ಸರ್ಕಾರಿ ವಿವರಣೆಯಲ್ಲಿನ ಮಸೂದೆಯ ಮಾಹಿತಿಯನ್ನು ದಾಖಲಿಸುತ್ತದೆ; ಎಲ್ಲಾ ಪ್ರಸ್ತಾವನೆಗಳು ಕಾಯ್ದೆಯಾಗಿ ಪ್ರಸ್ತುತ ಜಾರಿಯಲ್ಲಿವೆ ಎಂದು ಹೇಳುವುದಿಲ್ಲ. ಯಾವುದಾದರೂ ವಿಧಿಯನ್ನು ಅವಲಂಬಿಸುವ ಮೊದಲು ಅನ್ವಯಿಸುವ ಕಾಯ್ದೆ ಮತ್ತು ಜಾರಿ ಅಧಿಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    },
    category: "citizen-news",
    jurisdiction: { en: "India-wide", kn: "ಭಾರತದಾದ್ಯಂತ" },
    karnataka: false,
    publishedOn: "2026-04-04",
    source: {
      publisher: { en: "Press Information Bureau", kn: "ಪತ್ರಿಕಾ ಮಾಹಿತಿ ಬ್ಯೂರೋ" },
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2248925",
      type: "official-announcement",
    },
    ownerAuthorized: true,
    review: { status: "pending", checkedOn: "2026-12-07" },
  },
  {
    id: "four-labour-codes-announcement-2025",
    headline: {
      en: "Government announces four Labour Codes effective from 21 November 2025",
      kn: "ನಾಲ್ಕು ಕಾರ್ಮಿಕ ಸಂಹಿತೆಗಳು 21 ನವೆಂಬರ್ 2025ರಿಂದ ಜಾರಿ: ಸರ್ಕಾರದ ಪ್ರಕಟಣೆ",
    },
    summary: {
      en: "The Ministry of Labour and Employment’s PIB release of 21 November 2025 announces that the Code on Wages, Industrial Relations Code, Code on Social Security and Occupational Safety, Health and Working Conditions Code are being made effective from that date. The announcement describes the consolidation of 29 labour laws and changes affecting wages, safety and social protection. It is a government announcement, not the statutory text; application to a particular worker or employer requires checking the relevant code, rules and notifications.",
      kn: "21 ನವೆಂಬರ್ 2025ರ ಕಾರ್ಮಿಕ ಮತ್ತು ಉದ್ಯೋಗ ಸಚಿವಾಲಯದ PIB ಪ್ರಕಟಣೆಯು ವೇತನ ಸಂಹಿತೆ, ಕೈಗಾರಿಕಾ ಸಂಬಂಧಗಳ ಸಂಹಿತೆ, ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಸಂಹಿತೆ ಹಾಗೂ ಔದ್ಯೋಗಿಕ ಸುರಕ್ಷತೆ, ಆರೋಗ್ಯ ಮತ್ತು ಕೆಲಸದ ಪರಿಸ್ಥಿತಿಗಳ ಸಂಹಿತೆಗಳು ಆ ದಿನಾಂಕದಿಂದ ಜಾರಿಗೆ ಬರುತ್ತವೆ ಎಂದು ತಿಳಿಸುತ್ತದೆ. 29 ಕಾರ್ಮಿಕ ಕಾಯ್ದೆಗಳ ಏಕೀಕರಣ ಹಾಗೂ ವೇತನ, ಸುರಕ್ಷತೆ ಮತ್ತು ಸಾಮಾಜಿಕ ರಕ್ಷಣೆಗೆ ಸಂಬಂಧಿಸಿದ ಬದಲಾವಣೆಗಳನ್ನು ಪ್ರಕಟಣೆ ವಿವರಿಸುತ್ತದೆ. ಇದು ಸರ್ಕಾರಿ ಪ್ರಕಟಣೆ, ಕಾಯ್ದೆಯ ಮೂಲ ಪಠ್ಯವಲ್ಲ. ನಿರ್ದಿಷ್ಟ ಕಾರ್ಮಿಕ ಅಥವಾ ಉದ್ಯೋಗದಾತರಿಗೆ ಅನ್ವಯಿಸುವುದನ್ನು ತಿಳಿಯಲು ಸಂಬಂಧಿತ ಸಂಹಿತೆ, ನಿಯಮ ಮತ್ತು ಅಧಿಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಬೇಕು.",
    },
    category: "new-laws",
    jurisdiction: { en: "India-wide", kn: "ಭಾರತದಾದ್ಯಂತ" },
    karnataka: false,
    publishedOn: "2025-11-21",
    effectiveOn: "2025-11-21",
    source: {
      publisher: {
        en: "Ministry of Labour & Employment · PIB",
        kn: "ಕಾರ್ಮಿಕ ಮತ್ತು ಉದ್ಯೋಗ ಸಚಿವಾಲಯ · PIB",
      },
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463",
      type: "official-announcement",
    },
    ownerAuthorized: true,
    review: { status: "pending", checkedOn: "2026-12-07" },
  },
  {
    id: "supreme-court-digital-access-2025",
    headline: {
      en: "Supreme Court digital-access judgment addresses accessible KYC",
      kn: "ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಡಿಜಿಟಲ್ ಪ್ರವೇಶದ ತೀರ್ಪು: ಎಲ್ಲರಿಗೂ ಲಭ್ಯವಾಗುವ KYCಗೆ ಒತ್ತು",
    },
    summary: {
      en: "The Hindu’s report of 30 April 2025 describes the Supreme Court’s ruling that inclusive digital access to public services forms part of the right to life and liberty. The linked judgment in Pragya Prasun and Amar Jain directs changes to digital KYC processes so persons with disabilities are not excluded, including alternatives to inaccessible requirements. The judgment contains specific directions for the respondent authorities. Read the original decision for their scope; the summary is not a promise that every service has already implemented them.",
      kn: "30 ಏಪ್ರಿಲ್ 2025ರ The Hindu ವರದಿಯು ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಿಗೆ ಎಲ್ಲರನ್ನೂ ಒಳಗೊಂಡ ಡಿಜಿಟಲ್ ಪ್ರವೇಶವು ಜೀವ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯದ ಹಕ್ಕಿನ ಭಾಗವೆಂಬ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ನಿರ್ಧಾರವನ್ನು ವಿವರಿಸುತ್ತದೆ. ಲಿಂಕ್ ಮಾಡಿರುವ Pragya Prasun ಮತ್ತು Amar Jain ಪ್ರಕರಣಗಳ ತೀರ್ಪು, ಅಂಗವಿಕಲರು ಹೊರಗುಳಿಯದಂತೆ ಡಿಜಿಟಲ್ KYC ಪ್ರಕ್ರಿಯೆಗಳಲ್ಲಿ ಬದಲಾವಣೆಗಳು ಹಾಗೂ ಸುಲಭವಾಗಿ ಪೂರೈಸಲಾಗದ ಅವಶ್ಯಕತೆಗಳಿಗೆ ಪರ್ಯಾಯಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಪ್ರತಿವಾದಿ ಸಂಸ್ಥೆಗಳಿಗೆ ನಿರ್ದಿಷ್ಟ ನಿರ್ದೇಶನಗಳಿವೆ. ಅವುಗಳ ವ್ಯಾಪ್ತಿಗಾಗಿ ಮೂಲ ತೀರ್ಪನ್ನು ಓದಿ; ಎಲ್ಲ ಸೇವೆಗಳೂ ಈಗಾಗಲೇ ಅವುಗಳನ್ನು ಜಾರಿಗೊಳಿಸಿವೆ ಎಂದು ಈ ಸಾರಾಂಶ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.",
    },
    category: "supreme-court",
    jurisdiction: { en: "Supreme Court of India", kn: "ಭಾರತದ ಸುಪ್ರೀಂ ಕೋರ್ಟ್" },
    karnataka: false,
    publishedOn: "2025-04-30",
    decisionOn: "2025-04-30",
    source: {
      publisher: { en: "The Hindu", kn: "The Hindu" },
      url: "https://www.thehindu.com/news/national/sc-upholds-inclusive-digital-access-as-a-part-of-fundamental-right-to-life/article69508394.ece",
      type: "news-report",
    },
    supportingSources: [
      {
        publisher: { en: "Supreme Court of India", kn: "ಭಾರತದ ಸುಪ್ರೀಂ ಕೋರ್ಟ್" },
        url: "https://www.sci.gov.in/sci-get-pdf/?diary_no=178792024&from=latest_judgements_order&order_date=2025-04-30&type=j",
        type: "official-document",
      },
    ],
    ownerAuthorized: true,
    review: { status: "pending", checkedOn: "2026-12-07" },
  },
];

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