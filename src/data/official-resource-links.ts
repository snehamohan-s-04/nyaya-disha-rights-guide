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
      en: "Information Technology Act, 2000 — India Code",
      kn: "ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಕಾಯ್ದೆ, 2000 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/d41fe391-b9c0-40b1-afdc-ad034c7ac62f/sections",
  },
  consumer: {
    title: {
      en: "Consumer Protection Act, 2019 — India Code",
      kn: "ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2019 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/1b6c1754-47b1-411e-9607-1712a9caf368/sections",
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
      en: "POSH Act, 2013 — India Code",
      kn: "ಕಾರ್ಯಸ್ಥಳದ ಲೈಂಗಿಕ ಕಿರುಕುಳ ತಡೆ ಕಾಯ್ದೆ, 2013 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/6497706b-d8a5-4486-a968-9975498de966/sections",
  },
  dv: {
    title: {
      en: "Protection of Women from Domestic Violence Act, 2005 — India Code",
      kn: "ಮಹಿಳೆಯರ ಗೃಹ ಹಿಂಸೆಯಿಂದ ರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2005 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/4311e86f-7d98-40b6-8a80-2195278207cb/sections",
  },
  womenHelp: {
    title: { en: "Women Helpline 181 — MWCD", kn: "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181 — MWCD" },
    url: "https://wcd.gov.in/offerings/women--helpline--scheme",
  },
  rte: {
    title: { en: "Right to Education Act, 2009 — India Code", kn: "ಶಿಕ್ಷಣದ ಹಕ್ಕು ಕಾಯ್ದೆ, 2009 — ಇಂಡಿಯಾ ಕೋಡ್" },
    url: "https://indiacode.gov.in/act/f56d1ae7-9bbb-40cd-95ab-193eb5a5daaa/sections",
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
      en: "Code on Wages, 2019 — India Code",
      kn: "ವೇತನ ಸಂಹಿತೆ, 2019 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/77a51a9b-c4c0-455c-809c-13d2efb3c8e5/sections",
  },
  osh: {
    title: {
      en: "Occupational Safety, Health and Working Conditions Code, 2020 — India Code",
      kn: "ಔದ್ಯೋಗಿಕ ಸುರಕ್ಷತೆ, ಆರೋಗ್ಯ ಮತ್ತು ಕೆಲಸದ ಪರಿಸ್ಥಿತಿಗಳ ಸಂಹಿತೆ, 2020 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/68f0e43a-9120-4028-8e08-0f63f5a0e061/sections",
  },
  social: {
    title: {
      en: "Code on Social Security, 2020 — India Code",
      kn: "ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಸಂಹಿತೆ, 2020 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/1105cbcb-a765-4321-9758-8b92289371ac/sections",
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
      en: "Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code",
      kn: "ಭಾರತೀಯ ನಾಗರಿಕ ಸುರಕ್ಷಾ ಸಂಹಿತೆ, 2023 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3/sections",
  },
  motor: {
    title: {
      en: "Motor Vehicles Act, 1988 — India Code",
      kn: "ಮೋಟಾರು ವಾಹನಗಳ ಕಾಯ್ದೆ, 1988 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/2bbbcc40-38f1-4b15-ae94-646b85db4ee7/sections",
  },
  marriage: {
    title: {
      en: "Hindu Marriage Act, 1955 — India Code",
      kn: "ಹಿಂದೂ ವಿವಾಹ ಕಾಯ್ದೆ, 1955 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/33e4083a-e967-4091-b91f-915b4d3f95a8/sections",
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
      en: "Legal Services Authorities Act, 1987 — India Code",
      kn: "ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/a742f03e-3129-4b8d-8dda-af2a36190b18/sections",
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
      en: "Juvenile Justice (Care and Protection of Children) Act, 2015 — India Code",
      kn: "ಬಾಲ ನ್ಯಾಯ (ಮಕ್ಕಳ ಆರೈಕೆ ಮತ್ತು ರಕ್ಷಣೆ) ಕಾಯ್ದೆ, 2015 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/bfa75673-9ac9-4ce8-b5cf-836472c94203/sections",
  },
  childLabour: {
    title: {
      en: "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986 — India Code",
      kn: "ಬಾಲ ಮತ್ತು ಕಿಶೋರ ಕಾರ್ಮಿಕ (ನಿಷೇಧ ಮತ್ತು ನಿಯಂತ್ರಣ) ಕಾಯ್ದೆ, 1986 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/1fe940f9-b6ed-4d97-871c-587007b16632/sections",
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
      en: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — India Code",
      kn: "ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಪಾಲನೆ ಮತ್ತು ಕಲ್ಯಾಣ ಕಾಯ್ದೆ, 2007 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/2cc52f43-b784-447c-b84e-38cebfda552e/sections",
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
      en: "Protection of Plant Varieties and Farmers’ Rights Act, 2001 — India Code",
      kn: "ಸಸ್ಯ ತಳಿಗಳು ಮತ್ತು ರೈತರ ಹಕ್ಕುಗಳ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2001 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/66408705-b196-477f-9229-dc633f393a23/sections",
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
      en: "MSME Development Act, 2006 — India Code",
      kn: "MSME ಅಭಿವೃದ್ಧಿ ಕಾಯ್ದೆ, 2006 — ಇಂಡಿಯಾ ಕೋಡ್",
    },
    url: "https://indiacode.gov.in/act/86ae7935-56dd-41ee-b005-64e41f8548e3/sections",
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
  inheritance: {
    title: {
      en: "Hindu Succession Act, 1956 — India Code (where applicable)",
      kn: "ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1956 — ಇಂಡಿಯಾ ಕೋಡ್ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)",
    },
    url: "https://indiacode.gov.in/act/3371dabc-b1ab-4bb1-874d-0411dd1c44bd/sections",
  },
  indiaCode: {
    title: {
      en: "India Code — official legislation catalogue",
      kn: "ಇಂಡಿಯಾ ಕೋಡ್ — ಅಧಿಕೃತ ಕಾನೂನುಗಳ ಪಟ್ಟಿಕೆ",
    },
    url: "https://indiacode.gov.in/collections/69a0c1fb-7b22-4481-b16a-1dc59b5d02e6",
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
