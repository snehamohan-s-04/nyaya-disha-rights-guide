import type { Bilingual } from "@/lib/i18n";

export type ResourceDestination =
  { url: string; review?: never } | { url?: never; review: Bilingual };

export type AuditedResource = ResourceDestination & { title: Bilingual };

// Only live-tested, topic-matched destinations belong in this catalogue.
export const verifiedResources = {
  constitution: {
    title: {
      en: "Constitution of India (2026) — Legislative Department",
      kn: "ಭಾರತದ ಸಂವಿಧಾನ (2026) — ಶಾಸನ ಇಲಾಖೆ",
    },
    url: "https://www.legislative.gov.in/static/uploads/2025/07/95ef471035ee0b5e4e5b1cac3d3584c1.pdf",
  },
  it: {
    title: {
      en: "Information Technology Act, 2000 — MeitY",
      kn: "ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಕಾಯ್ದೆ, 2000 — MeitY",
    },
    url: "https://www.meity.gov.in/static/uploads/2024/03/ITbill_2000.pdf",
  },
  consumer: {
    title: {
      en: "Consumer Protection Act, 2019 — Department of Consumer Affairs",
      kn: "ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2019 — ಗ್ರಾಹಕ ವ್ಯವಹಾರಗಳ ಇಲಾಖೆ",
    },
    url: "https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf",
  },
  consumerHelp: {
    title: {
      en: "National Consumer Helpline — complaints and contact options",
      kn: "ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ — ದೂರು ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿ",
    },
    url: "https://consumerhelpline.gov.in/public/about",
  },
  posh: {
    title: {
      en: "POSH Act, 2013 — Ministry of Women and Child Development",
      kn: "ಕಾರ್ಯಸ್ಥಳದ ಲೈಂಗಿಕ ಕಿರುಕುಳ ತಡೆ ಕಾಯ್ದೆ, 2013 — ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ",
    },
    url: "https://wcd.gov.in/documents/uploaded/1710219823.pdf",
  },
  dv: {
    title: {
      en: "Protection of Women from Domestic Violence Act, 2005 — MWCD",
      kn: "ಮಹಿಳೆಯರ ಗೃಹ ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2005 — MWCD",
    },
    url: "https://wcd.gov.in/documents/uploaded/1710219616.pdf",
  },
  womenHelp: {
    title: { en: "Women Helpline 181 — MWCD", kn: "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181 — MWCD" },
    url: "https://wcd.gov.in/offerings/women--helpline--scheme",
  },
  rte: {
    title: { en: "Right to Education Act, 2009 — NCPCR", kn: "ಶಿಕ್ಷಣದ ಹಕ್ಕು ಕಾಯ್ದೆ, 2009 — NCPCR" },
    url: "https://ncpcr.gov.in/public/viewPdf/165648731362bbfd919b782_right-of-children-to-free-and-compulsory-education-act-2009.pdf",
  },
  rteRules: {
    title: {
      en: "Right to Education Rules, 2010 — NCPCR",
      kn: "ಶಿಕ್ಷಣದ ಹಕ್ಕಿನ ನಿಯಮಗಳು, 2010 — NCPCR",
    },
    url: "https://ncpcr.gov.in/public/viewPdf/165648735562bbfdbb1b959_right-of-children-to-free-and-compulsory-education-rules-2010-english-and-hindi.pdf",
  },
  anti: {
    title: {
      en: "National Anti-Ragging complaint portal and helpline",
      kn: "ರಾಷ್ಟ್ರೀಯ ರ್ಯಾಗಿಂಗ್ ವಿರೋಧಿ ದೂರು ಪೋರ್ಟಲ್ ಮತ್ತು ಸಹಾಯವಾಣಿ",
    },
    url: "https://www.antiragging.in/",
  },
  antiRules: {
    title: {
      en: "UGC Anti-Ragging Regulations, 2009 — official circular and regulations",
      kn: "UGC ರ್ಯಾಗಿಂಗ್ ವಿರೋಧಿ ನಿಯಮಗಳು, 2009 — ಅಧಿಕೃತ ಸುತ್ತೋಲೆ ಮತ್ತು ನಿಯಮಗಳು",
    },
    url: "https://antiragging.in/assets/pdf/annexure/Annexure-I.pdf",
  },
  wages: {
    title: {
      en: "Code on Wages, 2019 — Ministry of Labour and Employment",
      kn: "ವೇತನ ಸಂಹಿತೆ, 2019 — ಕಾರ್ಮಿಕ ಮತ್ತು ಉದ್ಯೋಗ ಸಚಿವಾಲಯ",
    },
    url: "https://www.labour.gov.in/static/uploads/2025/06/c328da14bbb15fc4ad571dc33e7a4ab3.pdf",
  },
  osh: {
    title: {
      en: "Occupational Safety, Health and Working Conditions Code, 2020",
      kn: "ಔದ್ಯೋಗಿಕ ಸುರಕ್ಷತೆ, ಆರೋಗ್ಯ ಮತ್ತು ಕೆಲಸದ ಪರಿಸ್ಥಿತಿಗಳ ಸಂಹಿತೆ, 2020",
    },
    url: "https://www.labour.gov.in/static/uploads/2025/07/e0971b414d2951d58dd958ecec9c8c09.pdf",
  },
  social: {
    title: {
      en: "Code on Social Security, 2020 — maternity benefits (Chapter VI)",
      kn: "ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಸಂಹಿತೆ, 2020 — ಮಾತೃತ್ವ ಸೌಲಭ್ಯಗಳು (ಅಧ್ಯಾಯ VI)",
    },
    url: "https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf",
  },
  compliance: {
    title: {
      en: "Labour-code compliance handbook for employers — Central Government sphere",
      kn: "ಉದ್ಯೋಗದಾತರಿಗೆ ಕಾರ್ಮಿಕ ಸಂಹಿತೆಗಳ ಅನುಸರಣೆ ಕೈಪಿಡಿ — ಕೇಂದ್ರ ಸರ್ಕಾರದ ವ್ಯಾಪ್ತಿ",
    },
    url: "https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf",
  },
  bnss: {
    title: {
      en: "Bharatiya Nagarik Suraksha Sanhita, 2023 — NCRB",
      kn: "ಭಾರತೀಯ ನಾಗರಿಕ ಸುರಕ್ಷಾ ಸಂಹಿತೆ, 2023 — NCRB",
    },
    url: "https://www.ncrb.mha.gov.in/uploads/SankalanPortal/DownloadPDF/BNSS2023.pdf",
  },
  motor: {
    title: {
      en: "Motor Vehicles Act, 1988 — Parivahan",
      kn: "ಮೋಟಾರು ವಾಹನಗಳ ಕಾಯ್ದೆ, 1988 — ಪರಿವಹನ",
    },
    url: "https://sarathi.parivahan.gov.in/sarathicms/api/v1/get-resource/VnNmVWpLTGdwSGpib001NHNyMnMxRVRYbiszV281MFpzandIMno1WXFjaz0=",
  },
  marriage: {
    title: {
      en: "Hindu Marriage Act, 1955 — official statutory text (where applicable)",
      kn: "ಹಿಂದೂ ವಿವಾಹ ಕಾಯ್ದೆ, 1955 — ಅಧಿಕೃತ ಕಾನೂನು ಪಠ್ಯ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
    },
    url: "https://igrsup.gov.in/prernadoc/Adhiniyam/pdfMarriage/hinduMarriageAct.pdf",
  },
  aid: {
    title: {
      en: "NALSA — free legal aid, eligibility and applications",
      kn: "NALSA — ಉಚಿತ ಕಾನೂನು ಸಹಾಯ, ಅರ್ಹತೆ ಮತ್ತು ಅರ್ಜಿಗಳು",
    },
    url: "https://nalsa.gov.in/legal-aid/",
  },
  legalAct: {
    title: {
      en: "Legal Services Authorities Act, 1987 — NALSA",
      kn: "ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 — NALSA",
    },
    url: "https://cdnbbsr.s3waas.gov.in/s32e45f93088c7db59767efef516b306aa/uploads/2025/04/202504081796627129.pdf",
  },
  karnatakaAid: {
    title: {
      en: "Karnataka Legal Services Authority — Acts and Rules",
      kn: "ಕರ್ನಾಟಕ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ — ಕಾಯ್ದೆಗಳು ಮತ್ತು ನಿಯಮಗಳು",
    },
    url: "https://karnataka.nalsa.gov.in/acts-and-rules/",
  },
  pocso: {
    title: {
      en: "POCSO — NCPCR Acts, Rules and child-protection guidance",
      kn: "POCSO — NCPCR ಕಾಯ್ದೆಗಳು, ನಿಯಮಗಳು ಮತ್ತು ಮಕ್ಕಳ ರಕ್ಷಣಾ ಮಾರ್ಗದರ್ಶನ",
    },
    url: "https://www.ncpcr.gov.in/public/pocso",
  },
  jj: {
    title: {
      en: "Juvenile Justice (Care and Protection of Children) Act, 2015 — CARA",
      kn: "ಬಾಲ ನ್ಯಾಯ (ಮಕ್ಕಳ ಆರೈಕೆ ಮತ್ತು ರಕ್ಷಣೆ) ಕಾಯ್ದೆ, 2015 — CARA",
    },
    url: "https://cara.wcd.gov.in/pdf/jj%20act%202015.pdf",
  },
  childLabour: {
    title: {
      en: "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986",
      kn: "ಬಾಲ ಮತ್ತು ಕಿಶೋರ ಕಾರ್ಮಿಕ (ನಿಷೇಧ ಮತ್ತು ನಿಯಂತ್ರಣ) ಕಾಯ್ದೆ, 1986",
    },
    url: "https://www.labour.gov.in/static/uploads/2025/06/2e8a5a3a8a785a9a96569af94290aee7.pdf",
  },
  childHelp: {
    title: {
      en: "Mission Vatsalya — child protection and Child Helpline 1098",
      kn: "ಮಿಷನ್ ವಾತ್ಸಲ್ಯ — ಮಕ್ಕಳ ರಕ್ಷಣೆ ಮತ್ತು ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ 1098",
    },
    url: "https://wcd.gov.in/offerings/mission-vatsalya-scheme",
  },
  senior: {
    title: {
      en: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — APSLSA",
      kn: "ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಪಾಲನೆ ಮತ್ತು ಕಲ್ಯಾಣ ಕಾಯ್ದೆ, 2007 — APSLSA",
    },
    url: "https://cdnbbsr.s3waas.gov.in/s39b6309f409265da22b33fecebd858e04/uploads/2025/09/20250926292846188.pdf",
  },
  seniorSupport: {
    title: {
      en: "NALSA Legal Services to Senior Citizens Scheme, 2016",
      kn: "NALSA ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಕಾನೂನು ಸೇವೆಗಳ ಯೋಜನೆ, 2016",
    },
    url: "https://haryana.nalsa.gov.in/scheme/nalsa-legal-services-to-senior-citizens-scheme-2016-2/",
  },
  ppv: {
    title: {
      en: "Protection of Plant Varieties and Farmers’ Rights Act, 2001 — PPV&FR Authority",
      kn: "ಸಸ್ಯ ತಳಿಗಳು ಮತ್ತು ರೈತರ ಹಕ್ಕುಗಳ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2001 — PPV&FR ಪ್ರಾಧಿಕಾರ",
    },
    url: "https://plantauthority.gov.in/sites/default/files/ppvfract2001.pdf",
  },
  ppvAuthority: {
    title: {
      en: "PPV&FR Authority — Act and official guidance",
      kn: "PPV&FR ಪ್ರಾಧಿಕಾರ — ಕಾಯ್ದೆ ಮತ್ತು ಅಧಿಕೃತ ಮಾರ್ಗದರ್ಶನ",
    },
    url: "https://plantauthority.gov.in/protection-plant-varieties-and-farmers-rights-act-2001",
  },
  pmKisan: {
    title: {
      en: "PM-KISAN — check beneficiary status",
      kn: "PM-KISAN — ಫಲಾನುಭವಿಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",
    },
    url: "https://pmkisan.gov.in/beneficiarystatus_new.aspx",
  },
  msme: {
    title: {
      en: "MSME Development Act, 2006 — Development Commissioner, MSME",
      kn: "MSME ಅಭಿವೃದ್ಧಿ ಕಾಯ್ದೆ, 2006 — ಅಭಿವೃದ್ಧಿ ಆಯುಕ್ತರು, MSME",
    },
    url: "https://www.dcmsme.gov.in/msmed2006.pdf",
  },
  msmeHelp: {
    title: {
      en: "MSME Samadhaan — official delayed-payment guidance",
      kn: "MSME ಸಮಾಧಾನ — ತಡವಾದ ಪಾವತಿಯ ಅಧಿಕೃತ ಮಾರ್ಗದರ್ಶನ",
    },
    url: "https://ramp.msme.gov.in/ramp/RAMP-initiative/msme-samadhaan/msme-samadhaan",
  },
  msmeGuidance: {
    title: {
      en: "MSME delayed-payment provisions and Facilitation Council guidance",
      kn: "MSME ತಡವಾದ ಪಾವತಿ ನಿಯಮಗಳು ಮತ್ತು ಸೌಲಭ್ಯ ಮಂಡಳಿಯ ಮಾರ್ಗದರ್ಶನ",
    },
    url: "https://ramp.msme.gov.in/ramp/sites/default/files/2026-05/msefc.pdf",
  },
} satisfies Record<string, AuditedResource>;

// No URL is exposed for an unverified destination. Evidence and candidates live in docs.
export const reviewResources = {
  cyber: {
    title: {
      en: "National Cyber Crime Reporting Portal",
      kn: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  emergency: {
    title: {
      en: "Emergency Response Support System — 112 website",
      kn: "ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ — 112 ಜಾಲತಾಣ",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  indiaCode: {
    title: {
      en: "India Code — official legislation catalogue",
      kn: "ಇಂಡಿಯಾ ಕೋಡ್ — ಅಧಿಕೃತ ಕಾನೂನುಗಳ ಪಟ್ಟಿಕೆ",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  inheritance: {
    title: {
      en: "Hindu Succession Act, 1956 — current consolidated text (where applicable)",
      kn: "ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಪ್ರಸ್ತುತ ಸಂಯೋಜಿತ ಪಠ್ಯ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  land: {
    title: {
      en: "Karnataka land records — local property and land services",
      kn: "ಕರ್ನಾಟಕ ಭೂ ದಾಖಲೆಗಳು — ಸ್ಥಳೀಯ ಆಸ್ತಿ ಮತ್ತು ಭೂ ಸೇವೆಗಳು",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  fir: {
    title: {
      en: "Karnataka Police — FIR information and copy service",
      kn: "ಕರ್ನಾಟಕ ಪೊಲೀಸ್ — FIR ಮಾಹಿತಿ ಮತ್ತು ಪ್ರತಿ ಸೇವೆ",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
  msmeFiling: {
    title: {
      en: "MSME Samadhaan — filing portal and FAQs",
      kn: "MSME ಸಮಾಧಾನ — ಅರ್ಜಿ ಪೋರ್ಟಲ್ ಮತ್ತು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    },
    review: {
      en: "Link needs review — access or current document could not be confirmed.",
      kn: "ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯ — ಪ್ರವೇಶ ಅಥವಾ ಪ್ರಸ್ತುತ ದಾಖಲೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.",
    },
  },
} satisfies Record<string, AuditedResource>;
