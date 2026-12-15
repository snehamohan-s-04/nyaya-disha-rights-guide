import type { Bilingual } from "@/lib/i18n";
import childrenImage from "@/assets/navigator/children-rights-illustration.webp.asset.json";
import consumerImage from "@/assets/navigator/consumer-complaints-illustration.webp.asset.json";
import familyImage from "@/assets/navigator/family-matrimonial-matters-illustration.webp.asset.json";
import propertyImage from "@/assets/navigator/land-property-disputes-illustration.webp.asset.json";
import cyberImage from "@/assets/navigator/online-fraud-digital-problems-illustration.webp.asset.json";
import seniorsImage from "@/assets/navigator/senior-citizens-rights-illustration.webp.asset.json";
import womenImage from "@/assets/navigator/women-domestic-safety-illustration.webp.asset.json";
import workplaceImage from "@/assets/navigator/workplace-unpaid-wages-illustration.webp.asset.json";

export interface NavigatorSituation {
  id: string;
  title: Bilingual;
  description: Bilingual;
  image: string;
  imageAlt: Bilingual;
  topicIds: string[];
  authorities: Bilingual[];
  legalAidHint: Bilingual;
  documents: Bilingual[];
  helplineNumbers: string[];
  urgent?: {
    title: Bilingual;
    text: Bilingual;
  };
}

export const navigatorCopy = {
  eyebrow: {
    en: "A visual path from concern to support",
    kn: "ಸಮಸ್ಯೆಯಿಂದ ಬೆಂಬಲದವರೆಗೆ ದೃಶ್ಯ ಮಾರ್ಗ",
  },
  title: { en: "Combined Legal Aid Navigator", kn: "ಸಂಯುಕ್ತ ಕಾನೂನು ಸಹಾಯ ನ್ಯಾವಿಗೇಟರ್" },
  intro: {
    en: "Choose a real-life situation to see relevant rights, practical actions, support services, possible legal-aid eligibility and useful documents in one clear action map.",
    kn: "ನೈಜ ಜೀವನದ ಪರಿಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಸಂಬಂಧಿತ ಹಕ್ಕುಗಳು, ಪ್ರಾಯೋಗಿಕ ಕ್ರಮಗಳು, ಬೆಂಬಲ ಸೇವೆಗಳು, ಸಾಧ್ಯ ಕಾನೂನು ಸಹಾಯ ಅರ್ಹತೆ ಮತ್ತು ಉಪಯುಕ್ತ ದಾಖಲೆಗಳನ್ನು ಒಂದೇ ಸ್ಪಷ್ಟ ಕ್ರಮ ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ.",
  },
  chooseTitle: { en: "What are you dealing with?", kn: "ನೀವು ಎಂಥಹ ಪರಿಸ್ಥಿತಿಯನ್ನು ಎದುರಿಸುತ್ತಿದ್ದೀರಿ?" },
  chooseIntro: {
    en: "Select the closest situation. This is curated general guidance, not a diagnosis, personalised recommendation or eligibility decision.",
    kn: "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಹತ್ತಿರದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ; ರೋಗನಿರ್ಣಯ, ವೈಯಕ್ತಿಕ ಶಿಫಾರಸು ಅಥವಾ ಅರ್ಹತಾ ನಿರ್ಧಾರವಲ್ಲ.",
  },
  viewMap: { en: "View action map", kn: "ಕ್ರಮ ನಕ್ಷೆಯನ್ನು ನೋಡಿ" },
  back: { en: "Choose another situation", kn: "ಮತ್ತೊಂದು ಪರಿಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ" },
  mapEyebrow: { en: "Your Legal Action Map", kn: "ನಿಮ್ಮ ಕಾನೂನು ಕ್ರಮ ನಕ್ಷೆ" },
  mapIntro: {
    en: "Follow the six sections in order, opening the detailed guides and official resources whenever you need more information.",
    kn: "ಆರು ವಿಭಾಗಗಳನ್ನು ಕ್ರಮವಾಗಿ ನೋಡಿ; ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಬೇಕಾದಾಗ ವಿವರವಾದ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳನ್ನು ತೆರೆಯಿರಿ.",
  },
  sections: {
    rights: { en: "Your rights", kn: "ನಿಮ್ಮ ಹಕ್ಕುಗಳು" },
    actions: { en: "Practical actions", kn: "ಪ್ರಾಯೋಗಿಕ ಕ್ರಮಗಳು" },
    authorities: { en: "Authorities and support", kn: "ಪ್ರಾಧಿಕಾರಗಳು ಮತ್ತು ಬೆಂಬಲ" },
    legalAid: { en: "Legal aid possibilities", kn: "ಕಾನೂನು ಸಹಾಯದ ಸಾಧ್ಯತೆಗಳು" },
    documents: { en: "Useful documents", kn: "ಉಪಯುಕ್ತ ದಾಖಲೆಗಳು" },
    resources: { en: "Official contacts and resources", kn: "ಅಧಿಕೃತ ಸಂಪರ್ಕಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು" },
  },
  detailedGuides: { en: "Read the related detailed guides", kn: "ಸಂಬಂಧಿತ ವಿವರವಾದ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಓದಿ" },
  call: { en: "Call", kn: "ಕರೆ ಮಾಡಿ" },
  notFound: { en: "This situation could not be found.", kn: "ಈ ಪರಿಸ್ಥಿತಿಯನ್ನು ಕಂಡುಹಿಡಿಯಲಾಗಲಿಲ್ಲ." },
  documentsNote: {
    en: "Keep what is relevant and safely available. You do not need to delay urgent help because a document is missing.",
    kn: "ಸಂಬಂಧಿತ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ. ದಾಖಲೆ ಇಲ್ಲವೆಂದು ತುರ್ತು ಸಹಾಯವನ್ನು ವಿಳಂಬ ಮಾಡಬೇಡಿ.",
  },
} as const;

export const section12Guide = {
  title: {
    en: "Who may be eligible under Section 12?",
    kn: "ವಿಭಾಗ 12 ರ ಅಡಿಯಲ್ಲಿ ಯಾರು ಅರ್ಹರಾಗಿರಬಹುದು?",
  },
  intro: {
    en: "Section 12 of the Legal Services Authorities Act, 1987 lists people entitled to free legal services when they also meet the Act’s requirements. You may fall within one or more categories. The Legal Services Authority—not this page—decides your application, and Section 13 also requires a genuine case.",
    kn: "ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 ರ ವಿಭಾಗ 12, ಕಾಯ್ದೆಯ ಇತರ ಷರತ್ತುಗಳೂ ಪೂರೈಸಿದಾಗ ಉಚಿತ ಕಾನೂನು ಸೇವೆಗಳಿಗೆ ಅರ್ಹರಾದ ವ್ಯಕ್ತಿಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ. ನೀವು ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ವರ್ಗಗಳಿಗೆ ಸೇರಬಹುದು. ನಿಮ್ಮ ಅರ್ಜಿಯ ನಿರ್ಧಾರವನ್ನು ಈ ಪುಟವಲ್ಲ, ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರವೇ ಮಾಡುತ್ತದೆ; ವಿಭಾಗ 13 ರ ಪ್ರಕಾರ ಪ್ರಕರಣವೂ ನೈಜವಾಗಿರಬೇಕು.",
  },
  categories: [
    { en: "A member of a Scheduled Caste or Scheduled Tribe.", kn: "ಪರಿಶಿಷ್ಟ ಜಾತಿ ಅಥವಾ ಪರಿಶಿಷ್ಟ ಪಂಗಡಕ್ಕೆ ಸೇರಿದ ವ್ಯಕ್ತಿ." },
    { en: "A victim of trafficking in human beings or of begar as referred to in Article 23 of the Constitution.", kn: "ಮಾನವ ವ್ಯಾಪಾರದ ಶಿಕಾರಿಯಾಗಿರುವ ಅಥವಾ ಸಂವಿಧಾನದ 23ನೇ ವಿಧಿಯಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿದ ಬೇಗರ್‌ಗೆ ಒಳಗಾದ ವ್ಯಕ್ತಿ." },
    { en: "A woman or a child.", kn: "ಮಹಿಳೆ ಅಥವಾ ಮಗು." },
    { en: "A person with mental illness or disability within the meaning of the Act.", kn: "ಕಾಯ್ದೆಯ ಅರ್ಥದಲ್ಲಿ ಮಾನಸಿಕ ಅಸ್ವಸ್ಥತೆ ಅಥವಾ ಅಂಗವೈಕಲ್ಯ ಹೊಂದಿರುವ ವ್ಯಕ್ತಿ." },
    { en: "A person in circumstances of undeserved want, such as a victim of mass disaster, ethnic violence, caste atrocity, flood, drought, earthquake or industrial disaster.", kn: "ಸಾಮೂಹಿಕ ವಿಪತ್ತು, ಜನಾಂಗೀಯ ಹಿಂಸೆ, ಜಾತಿ ಅತ್ಯಾಚಾರ, ಪ್ರವಾಹ, ಬರಗಾಲ, ಭೂಕಂಪ ಅಥವಾ ಕೈಗಾರಿಕಾ ವಿಪತ್ತಿನಂತಹ ಸಂದರ್ಭಗಳಲ್ಲಿ ಅನ್ಯಾಯದ ಕಷ್ಟಕ್ಕೀಡಾದ ವ್ಯಕ್ತಿ." },
    { en: "An industrial workman.", kn: "ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕ." },
    { en: "A person in custody, including the custodial settings specified in the Act.", kn: "ಕಾಯ್ದೆಯಲ್ಲಿ ನಿರ್ದಿಷ್ಟಪಡಿಸಿದ ಸ್ಥಳಗಳನ್ನು ಒಳಗೊಂಡು ಕಸ್ಟಡಿಯಲ್ಲಿರುವ ವ್ಯಕ್ತಿ." },
    { en: "A person within the annual income ceiling prescribed for the relevant forum under Section 12(h).", kn: "ವಿಭಾಗ 12(h) ರ ಅಡಿಯಲ್ಲಿ ಸಂಬಂಧಿತ ನ್ಯಾಯಾಲಯಕ್ಕೆ ವಿಧಿಸಲಾದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿಯೊಳಗೆ ಬರುವ ವ್ಯಕ್ತಿ." },
  ] satisfies Bilingual[],
  incomeTitle: { en: "Verified Karnataka income criteria", kn: "ಪರಿಶೀಲಿಸಿದ ಕರ್ನಾಟಕ ಆದಾಯ ಮಾನದಂಡ" },
  income: {
    en: "NALSA’s official schedule lists Karnataka’s annual income ceiling as below ₹3,00,000 for cases before courts other than the Supreme Court, and below ₹5,00,000 for Supreme Court cases. Ask the authority to confirm the current ceiling and which forum applies to you.",
    kn: "NALSA ಯ ಅಧಿಕೃತ ಪಟ್ಟಿಯ ಪ್ರಕಾರ, ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಹೊರತುಪಡಿಸಿ ಇತರ ನ್ಯಾಯಾಲಯಗಳ ಪ್ರಕರಣಗಳಿಗೆ ಕರ್ನಾಟಕದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ₹3,00,000 ಕ್ಕಿಂತ ಕಡಿಮೆ; ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಪ್ರಕರಣಗಳಿಗೆ ₹5,00,000 ಕ್ಕಿಂತ ಕಡಿಮೆ. ಪ್ರಸ್ತುತ ಮಿತಿ ಮತ್ತು ನಿಮಗೆ ಯಾವ ನ್ಯಾಯಾಲಯ ಅನ್ವಯಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
  },
  confirmationTitle: { en: "How to confirm and apply", kn: "ಖಚಿತಪಡಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ" },
  confirmationSteps: [
    { en: "Contact your District Legal Services Authority, the Karnataka State Legal Services Authority or NALSA’s helpline 15100.", kn: "ನಿಮ್ಮ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ, ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ ಅಥವಾ NALSA ಸಹಾಯವಾಣಿ 15100 ಅನ್ನು ಸಂಪರ್ಕಿಸಿ." },
    { en: "Explain your situation and ask which Section 12 category, current income ceiling and application process apply to your case and forum.", kn: "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ವಿವರಿಸಿ; ನಿಮ್ಮ ಪ್ರಕರಣ ಮತ್ತು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಯಾವ ವಿಭಾಗ 12 ವರ್ಗ, ಪ್ರಸ್ತುತ ಆದಾಯ ಮಿತಿ ಮತ್ತು ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ ಅನ್ವಯಿಸುತ್ತದೆ ಎಂದು ಕೇಳಿ." },
    { en: "Ask which documents are needed and submit the application with the available records. The authority reviews the facts and decides whether legal services can be provided.", kn: "ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು ಎಂದು ಕೇಳಿ, ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ಪ್ರಾಧಿಕಾರವು ಸಂಗತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಕಾನೂನು ಸೇವೆ ನೀಡಬಹುದೇ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ." },
  ] satisfies Bilingual[],
  sourceNote: {
    en: "Sources: Section 12 of the Legal Services Authorities Act, 1987; NALSA’s official legal-aid page and income schedule, checked on 13 December 2026.",
    kn: "ಮೂಲಗಳು: ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 ರ ವಿಭಾಗ 12; NALSA ಯ ಅಧಿಕೃತ ಕಾನೂನು ಸಹಾಯ ಪುಟ ಮತ್ತು ಆದಾಯ ಪಟ್ಟಿ — 13 ಡಿಸೆಂಬರ್ 2026 ರಂದು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.",
  },
} as const;

export const navigatorSituations: NavigatorSituation[] = [
  {
    id: "women-domestic-safety",
    title: { en: "Women’s rights and domestic safety", kn: "ಮಹಿಳೆಯರ ಹಕ್ಕುಗಳು ಮತ್ತು ಗೃಹ ಸುರಕ್ಷತೆ" },
    description: { en: "Find safety options, protection routes and support for harassment or domestic violence.", kn: "ಕಿರುಕುಳ ಅಥವಾ ಗೃಹ ಹಿಂಸೆಯ ಸಂದರ್ಭದಲ್ಲಿ ಸುರಕ್ಷತಾ ಆಯ್ಕೆಗಳು, ರಕ್ಷಣಾ ಮಾರ್ಗಗಳು ಮತ್ತು ಬೆಂಬಲವನ್ನು ತಿಳಿಯಿರಿ." },
    image: womenImage.url,
    imageAlt: { en: "Illustration of a woman reviewing support options with a community counsellor", kn: "ಸಮುದಾಯ ಸಲಹೆಗಾರರೊಂದಿಗೆ ಬೆಂಬಲದ ಆಯ್ಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವ ಮಹಿಳೆಯ ಚಿತ್ರಣ" },
    topicIds: ["women", "legalaid"],
    authorities: [
      { en: "Police or emergency services when there is immediate danger.", kn: "ತಕ್ಷಣದ ಅಪಾಯವಿದ್ದಾಗ ಪೊಲೀಸರು ಅಥವಾ ತುರ್ತು ಸೇವೆಗಳು." },
      { en: "Women Helpline, One Stop Centre, Protection Officer or the appropriate workplace committee.", kn: "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ, ಒನ್ ಸ್ಟಾಪ್ ಕೇಂದ್ರ, ರಕ್ಷಣಾಧಿಕಾರಿ ಅಥವಾ ಸೂಕ್ತ ಕಾರ್ಯಸ್ಥಳದ ಸಮಿತಿ." },
      { en: "District Legal Services Authority for advice, representation and support options.", kn: "ಸಲಹೆ, ನ್ಯಾಯಾಲಯದ ಪ್ರತಿನಿಧಿತ್ವ ಮತ್ತು ಬೆಂಬಲದ ಆಯ್ಕೆಗಳಿಗೆ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ." },
    ],
    legalAidHint: { en: "Women are expressly included in Section 12(c), so you may be eligible. The authority must still confirm your application and the genuine-case requirement.", kn: "ವಿಭಾಗ 12(c) ಯಲ್ಲಿ ಮಹಿಳೆಯರನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ನೀವು ಅರ್ಹರಾಗಿರಬಹುದು. ಆದರೂ ಪ್ರಾಧಿಕಾರವು ನಿಮ್ಮ ಅರ್ಜಿ ಮತ್ತು ನೈಜ ಪ್ರಕರಣದ ಷರತ್ತನ್ನು ಖಚಿತಪಡಿಸಬೇಕು." },
    documents: [
      { en: "Any complaints, medical records, photographs or messages that are relevant and safe to keep.", kn: "ಸಂಬಂಧಿತ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಬಹುದಾದ ದೂರುಗಳು, ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳು, ಫೋಟೋಗಳು ಅಥವಾ ಸಂದೇಶಗಳು." },
      { en: "Identity and contact details, if available.", kn: "ಲಭ್ಯವಿದ್ದರೆ ಗುರುತಿನ ಮತ್ತು ಸಂಪರ್ಕ ವಿವರಗಳು." },
      { en: "Relevant marriage, residence or workplace records for the support you seek.", kn: "ನೀವು ಕೋರುವ ಬೆಂಬಲಕ್ಕೆ ಸಂಬಂಧಿತ ವಿವಾಹ, ವಸತಿ ಅಥವಾ ಕಾರ್ಯಸ್ಥಳದ ದಾಖಲೆಗಳು." },
    ],
    helplineNumbers: ["112", "181", "15100"],
    urgent: {
      title: { en: "Immediate danger?", kn: "ತಕ್ಷಣದ ಅಪಾಯವಿದೆಯೇ?" },
      text: { en: "Call 112. You can also contact Women Helpline 181 for assistance, guidance or shelter support.", kn: "112 ಗೆ ಕರೆ ಮಾಡಿ. ಸಹಾಯ, ಮಾರ್ಗದರ್ಶನ ಅಥವಾ ವಸತಿ ಬೆಂಬಲಕ್ಕಾಗಿ ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181 ಅನ್ನು ಸಹ ಸಂಪರ್ಕಿಸಬಹುದು." },
    },
  },
  {
    id: "workplace-unpaid-wages",
    title: { en: "Workplace issues and unpaid wages", kn: "ಕಾರ್ಯಸ್ಥಳದ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಬಾಕಿ ವೇತನ" },
    description: { en: "Organise pay records, raise the concern and identify the right labour or workplace support.", kn: "ವೇತನ ದಾಖಲೆಗಳನ್ನು ವ್ಯವಸ್ಥಿತಗೊಳಿಸಿ, ಸಮಸ್ಯೆಯನ್ನು ಮುಂದಿಟ್ಟು ಸೂಕ್ತ ಕಾರ್ಮಿಕ ಅಥವಾ ಕಾರ್ಯಸ್ಥಳದ ಬೆಂಬಲವನ್ನು ಗುರುತಿಸಿ." },
    image: workplaceImage.url,
    imageAlt: { en: "Illustration of workshop employees discussing a wage record with a legal-aid worker", kn: "ಕಾನೂನು ಸಹಾಯ ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ವೇತನ ದಾಖಲೆಯನ್ನು ಚರ್ಚಿಸುತ್ತಿರುವ ಕಾರ್ಯಾಗಾರದ ಉದ್ಯೋಗಿಗಳ ಚಿತ್ರಣ" },
    topicIds: ["workplace", "legalaid"],
    authorities: [
      { en: "Your employer, manager or human-resources department for a written wage query.", kn: "ವೇತನದ ಬಗ್ಗೆ ಬರಹದ ವಿಚಾರಣೆಗೆ ನಿಮ್ಮ ಉದ್ಯೋಗದಾತ, ವ್ಯವಸ್ಥಾಪಕರು ಅಥವಾ ಮಾನವ ಸಂಪನ್ಮೂಲ ಇಲಾಖೆ." },
      { en: "The Labour Commissioner’s office or relevant labour authority in your area.", kn: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರ ಕಚೇರಿ ಅಥವಾ ಸಂಬಂಧಿತ ಕಾರ್ಮಿಕ ಪ್ರಾಧಿಕಾರ." },
      { en: "An Internal Committee or district Local Committee for workplace sexual-harassment concerns.", kn: "ಕಾರ್ಯಸ್ಥಳದ ಲೈಂಗಿಕ ಕಿರುಕುಳದ ಸಮಸ್ಯೆಗಳಿಗೆ ಆಂತರಿಕ ಸಮಿತಿ ಅಥವಾ ಜಿಲ್ಲಾ ಸ್ಥಳೀಯ ಸಮಿತಿ." },
    ],
    legalAidHint: { en: "Industrial workmen are expressly included in Section 12(f). Other workers may qualify under another category, including income; ask the authority which category applies rather than assuming.", kn: "ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕರನ್ನು ವಿಭಾಗ 12(f) ನಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ. ಇತರ ಕಾರ್ಮಿಕರು ಆದಾಯ ಸೇರಿದಂತೆ ಬೇರೆ ವರ್ಗದ ಅಡಿಯಲ್ಲಿ ಅರ್ಹರಾಗಬಹುದು; ಊಹಿಸದೆ ಯಾವ ವರ್ಗ ಅನ್ವಯಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ಕೇಳಿ." },
    documents: [
      { en: "Employment letter, contract, identity records and bank details, where available.", kn: "ಲಭ್ಯವಿರುವಲ್ಲಿ ಉದ್ಯೋಗ ಪತ್ರ, ಒಪ್ಪಂದ, ಗುರುತಿನ ದಾಖಲೆಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳು." },
      { en: "Payslips, attendance records, timesheets and bank statements.", kn: "ವೇತನಪಟ್ಟಿಗಳು, ಹಾಜರಾತಿ ದಾಖಲೆಗಳು, ಕೆಲಸದ ಸಮಯಪಟ್ಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು." },
      { en: "Written requests, notices and communications with the employer.", kn: "ಬರಹದ ವಿನಂತಿಗಳು, ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಉದ್ಯೋಗದಾತರೊಂದಿಗಿನ ಸಂವಹನಗಳು." },
    ],
    helplineNumbers: ["15100"],
  },
  {
    id: "land-property-disputes",
    title: { en: "Land and property disputes", kn: "ಭೂಮಿ ಮತ್ತು ಆಸ್ತಿ ವಿವಾದಗಳು" },
    description: { en: "Bring together ownership, tenancy or inheritance records before choosing a local remedy.", kn: "ಸ್ಥಳೀಯ ಪರಿಹಾರವನ್ನು ಆಯ್ಕೆಮಾಡುವ ಮೊದಲು ಒಡೆತನ, ಬಾಡಿಗೆ ಅಥವಾ ಉತ್ತರಾಧಿಕಾರ ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ." },
    image: propertyImage.url,
    imageAlt: { en: "Illustration of a farming couple reviewing a property map with a records assistant", kn: "ದಾಖಲೆ ಸಹಾಯಕರೊಂದಿಗೆ ಆಸ್ತಿ ನಕ್ಷೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವ ರೈತ ದಂಪತಿಗಳ ಚಿತ್ರಣ" },
    topicIds: ["property", "legalaid"],
    authorities: [
      { en: "The relevant land-records, revenue, registration or tenancy authority for the property and issue.", kn: "ಆಸ್ತಿ ಮತ್ತು ಸಮಸ್ಯೆಗೆ ಸಂಬಂಧಿತ ಭೂ ದಾಖಲೆ, ಆದಾಯ, ನೋಂದಣಿ ಅಥವಾ ಬಾಡಿಗೆ ಪ್ರಾಧಿಕಾರ." },
      { en: "A civil court or other appropriate forum, after local advice about the applicable process.", kn: "ಅನ್ವಯಿಸುವ ಪ್ರಕ್ರಿಯೆಯ ಬಗ್ಗೆ ಸ್ಥಳೀಯ ಸಲಹೆ ಪಡೆದ ನಂತರ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಇತರ ಸೂಕ್ತ ವೇದಿಕೆ." },
      { en: "The Legal Services Authority for advice or mediation where appropriate.", kn: "ಸೂಕ್ತವಾದಲ್ಲಿ ಸಲಹೆ ಅಥವಾ ಮಧ್ಯಸ್ಥಿಕೆಗೆ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ." },
    ],
    legalAidHint: { en: "A land or property dispute is not itself a Section 12 eligibility category. You may qualify through another listed category, such as Scheduled Caste or Tribe status, disability, specified disasters or income.", kn: "ಭೂಮಿ ಅಥವಾ ಆಸ್ತಿ ವಿವಾದವು ಸ್ವತಃ ವಿಭಾಗ 12 ರ ಅರ್ಹತಾ ವರ್ಗವಲ್ಲ. ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ, ಅಂಗವೈಕಲ್ಯ, ನಿರ್ದಿಷ್ಟ ವಿಪತ್ತುಗಳು ಅಥವಾ ಆದಾಯದಂತಹ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಬೇರೆ ವರ್ಗದ ಮೂಲಕ ನೀವು ಅರ್ಹರಾಗಬಹುದು." },
    documents: [
      { en: "Sale, title, inheritance or gift documents relevant to the property.", kn: "ಆಸ್ತಿಗೆ ಸಂಬಂಧಿತ ಮಾರಾಟ, ಹಕ್ಕುಪತ್ರ, ಉತ್ತರಾಧಿಕಾರ ಅಥವಾ ದಾನ ದಾಖಲೆಗಳು." },
      { en: "Current land or municipal records, tax receipts and registered agreements.", kn: "ಪ್ರಸ್ತುತ ಭೂ ಅಥವಾ ಪೌರ ದಾಖಲೆಗಳು, ತೆರಿಗೆ ರಸೀದಿಗಳು ಮತ್ತು ನೋಂದಾಯಿತ ಒಪ್ಪಂದಗಳು." },
      { en: "Tenancy agreements, rent receipts, notices and written communications.", kn: "ಬಾಡಿಗೆ ಒಪ್ಪಂದಗಳು, ಬಾಡಿಗೆ ರಸೀದಿಗಳು, ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಬರಹದ ಸಂವಹನಗಳು." },
      { en: "A simple timeline of possession, payments and the dispute.", kn: "ಒಕ್ಕಲು, ಪಾವತಿಗಳು ಮತ್ತು ವಿವಾದದ ಸರಳ ಕಾಲಕ್ರಮ." },
    ],
    helplineNumbers: ["15100"],
  },
  {
    id: "children-rights",
    title: { en: "Children’s rights", kn: "ಮಕ್ಕಳ ಹಕ್ಕುಗಳು" },
    description: { en: "Find child-sensitive protection, education support and safe routes for a trusted adult to seek help.", kn: "ಮಕ್ಕಳಿಗೆ ಸೂಕ್ತ ರಕ್ಷಣೆ, ಶಿಕ್ಷಣ ಬೆಂಬಲ ಮತ್ತು ನಂಬಿಕಸ್ಥ ವಯಸ್ಕರು ಸುರಕ್ಷಿತವಾಗಿ ಸಹಾಯ ಪಡೆಯುವ ಮಾರ್ಗಗಳನ್ನು ತಿಳಿಯಿರಿ." },
    image: childrenImage.url,
    imageAlt: { en: "Illustration of a teacher sharing books with two children in a safe classroom", kn: "ಸುರಕ್ಷಿತ ತರಗತಿಯಲ್ಲಿ ಇಬ್ಬರು ಮಕ್ಕಳೊಂದಿಗೆ ಪುಸ್ತಕಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಿರುವ ಶಿಕ್ಷಕಿಯ ಚಿತ್ರಣ" },
    topicIds: ["child-safety", "students", "legalaid"],
    authorities: [
      { en: "Emergency services when a child is in immediate danger.", kn: "ಮಗು ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದಾಗ ತುರ್ತು ಸೇವೆಗಳು." },
      { en: "Child Helpline 1098, local child-protection authorities or police for a suspected offence.", kn: "ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ 1098, ಸ್ಥಳೀಯ ಮಕ್ಕಳ ರಕ್ಷಣಾ ಪ್ರಾಧಿಕಾರಗಳು ಅಥವಾ ಅಪರಾಧದ ಅನುಮಾನವಿದ್ದರೆ ಪೊಲೀಸರು." },
      { en: "The school, education authority or anti-ragging body for an education-related concern.", kn: "ಶಿಕ್ಷಣಕ್ಕೆ ಸಂಬಂಧಿತ ಸಮಸ್ಯೆಗೆ ಶಾಲೆ, ಶಿಕ್ಷಣ ಪ್ರಾಧಿಕಾರ ಅಥವಾ ರ್ಯಾಗಿಂಗ್ ವಿರೋಧಿ ಸಂಸ್ಥೆ." },
    ],
    legalAidHint: { en: "Children are expressly included in Section 12(c), so a child may be eligible. A parent, guardian or trusted adult can ask the authority how to make and support the application.", kn: "ಮಕ್ಕಳನ್ನು ವಿಭಾಗ 12(c) ಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಮಗು ಅರ್ಹವಾಗಿರಬಹುದು. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮತ್ತು ಬೆಂಬಲ ನೀಡುವ ವಿಧಾನವನ್ನು ಪೋಷಕರು, ಪಾಲಕರು ಅಥವಾ ನಂಬಿಕಸ್ಥ ವಯಸ್ಕರು ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ಕೇಳಬಹುದು." },
    documents: [
      { en: "Birth, age or school records when available and relevant.", kn: "ಲಭ್ಯವಿದ್ದು ಸಂಬಂಧಿತವಾದಾಗ ಜನನ, ವಯಸ್ಸು ಅಥವಾ ಶಾಲಾ ದಾಖಲೆಗಳು." },
      { en: "Parent, guardian or trusted-adult contact and identity details.", kn: "ಪೋಷಕರು, ಪಾಲಕರು ಅಥವಾ ನಂಬಿಕಸ್ಥ ವಯಸ್ಕರ ಸಂಪರ್ಕ ಮತ್ತು ಗುರುತಿನ ವಿವರಗಳು." },
      { en: "Relevant reports or records, without publicly sharing the child’s identity or private details.", kn: "ಮಗುವಿನ ಗುರುತು ಅಥವಾ ಖಾಸಗಿ ವಿವರಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚದೆ ಸಂಬಂಧಿತ ವರದಿಗಳು ಅಥವಾ ದಾಖಲೆಗಳು." },
    ],
    helplineNumbers: ["112", "1098", "15100"],
    urgent: {
      title: { en: "Is a child in immediate danger?", kn: "ಮಗು ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದೆಯೇ?" },
      text: { en: "Call 112. Child Helpline 1098 can also connect a child in need of care or protection with support.", kn: "112 ಗೆ ಕರೆ ಮಾಡಿ. ಆರೈಕೆ ಅಥವಾ ರಕ್ಷಣೆ ಬೇಕಾಗಿರುವ ಮಗುವಿಗೆ ಬೆಂಬಲ ಸಿಗುವಂತೆ ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ 1098 ಸಹ ಸಹಾಯ ಮಾಡಬಹುದು." },
    },
  },
  {
    id: "senior-citizens-rights",
    title: { en: "Senior citizens’ rights", kn: "ಹಿರಿಯ ನಾಗರಿಕರ ಹಕ್ಕುಗಳು" },
    description: { en: "Explore maintenance, welfare, property and family-support options with local guidance.", kn: "ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಪಾಲನೆ, ಕಲ್ಯಾಣ, ಆಸ್ತಿ ಮತ್ತು ಕುಟುಂಬ ಬೆಂಬಲದ ಆಯ್ಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ." },
    image: seniorsImage.url,
    imageAlt: { en: "Illustration of an older couple organising documents with family and a support worker", kn: "ಕುಟುಂಬ ಮತ್ತು ಬೆಂಬಲ ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ದಾಖಲೆಗಳನ್ನು ವ್ಯವಸ್ಥಿತಗೊಳಿಸುತ್ತಿರುವ ಹಿರಿಯ ದಂಪತಿಗಳ ಚಿತ್ರಣ" },
    topicIds: ["senior-support", "property", "legalaid"],
    authorities: [
      { en: "The district social-welfare office or the local authority handling senior-maintenance matters.", kn: "ಜಿಲ್ಲಾ ಸಮಾಜ ಕಲ್ಯಾಣ ಕಚೇರಿ ಅಥವಾ ಹಿರಿಯರ ಪಾಲನೆ ವಿಷಯಗಳನ್ನು ನಿರ್ವಹಿಸುವ ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ." },
      { en: "The District Legal Services Authority for advice and the applicable local process.", kn: "ಸಲಹೆ ಮತ್ತು ಅನ್ವಯಿಸುವ ಸ್ಥಳೀಯ ಪ್ರಕ್ರಿಯೆಗೆ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ." },
      { en: "Emergency services if an older person is in immediate danger.", kn: "ಹಿರಿಯ ನಾಗರಿಕರು ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದರೆ ತುರ್ತು ಸೇವೆಗಳು." },
    ],
    legalAidHint: { en: "Senior-citizen status alone is not a standalone Section 12 category, but an older person may qualify through disability, Scheduled Caste or Tribe status, income or another listed category. NALSA also has a senior-citizens legal-services scheme.", kn: "ಹಿರಿಯ ನಾಗರಿಕ ಎಂಬುದು ಮಾತ್ರವೇ ವಿಭಾಗ 12 ರ ಪ್ರತ್ಯೇಕ ವರ್ಗವಲ್ಲ; ಆದರೆ ಅಂಗವೈಕಲ್ಯ, ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ, ಆದಾಯ ಅಥವಾ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಬೇರೆ ವರ್ಗದ ಮೂಲಕ ಹಿರಿಯರು ಅರ್ಹರಾಗಬಹುದು. NALSA ವು ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ಕಾನೂನು ಸೇವಾ ಯೋಜನೆಯನ್ನೂ ಹೊಂದಿದೆ." },
    documents: [
      { en: "Age and identity records, plus contact details for a trusted support person.", kn: "ವಯಸ್ಸು ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳು, ಹಾಗೂ ನಂಬಿಕಸ್ಥ ಬೆಂಬಲದ ವ್ಯಕ್ತಿಯ ಸಂಪರ್ಕ ವಿವರಗಳು." },
      { en: "Relevant pension, income, expense or maintenance records.", kn: "ಸಂಬಂಧಿತ ಪಿಂಚಣಿ, ಆದಾಯ, ವೆಚ್ಚ ಅಥವಾ ಪಾಲನೆ ದಾಖಲೆಗಳು." },
      { en: "Property, tenancy, family or medical records related to the concern.", kn: "ಸಮಸ್ಯೆಗೆ ಸಂಬಂಧಿತ ಆಸ್ತಿ, ಬಾಡಿಗೆ, ಕುಟುಂಬ ಅಥವಾ ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳು." },
    ],
    helplineNumbers: ["112", "15100"],
    urgent: {
      title: { en: "Is an older person in immediate danger?", kn: "ಹಿರಿಯ ನಾಗರಿಕರು ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದಾರೆಯೇ?" },
      text: { en: "Call 112 for emergency assistance. For non-urgent legal guidance, contact the District Legal Services Authority or NALSA on 15100.", kn: "ತುರ್ತು ಸಹಾಯಕ್ಕೆ 112 ಗೆ ಕರೆ ಮಾಡಿ. ತುರ್ತು ಅಲ್ಲದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ ಅಥವಾ NALSA 15100 ಅನ್ನು ಸಂಪರ್ಕಿಸಿ." },
    },
  },
  {
    id: "consumer-complaints",
    title: { en: "Consumer complaints", kn: "ಗ್ರಾಹಕ ದೂರುಗಳು" },
    description: { en: "Preserve purchase evidence, contact the seller and find the appropriate consumer-support route.", kn: "ಖರೀದಿ ಪುರಾವೆಗಳನ್ನು ಉಳಿಸಿ, ಮಾರಾಟಗಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಸೂಕ್ತ ಗ್ರಾಹಕ ಬೆಂಬಲದ ಮಾರ್ಗವನ್ನು ಹುಡುಕಿ." },
    image: consumerImage.url,
    imageAlt: { en: "Illustration of shoppers presenting an appliance and receipt at a consumer support desk", kn: "ಗ್ರಾಹಕ ಬೆಂಬಲ ಕೌಂಟರಿನಲ್ಲಿ ಉಪಕರಣ ಮತ್ತು ರಸೀದಿಯನ್ನು ತೋರಿಸುತ್ತಿರುವ ಗ್ರಾಹಕರ ಚಿತ್ರಣ" },
    topicIds: ["consumer", "legalaid"],
    authorities: [
      { en: "The seller or service provider through a written complaint first, where practical.", kn: "ಸಾಧ್ಯವಾದಲ್ಲಿ ಮೊದಲು ಮಾರಾಟಗಾರ ಅಥವಾ ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ಬರಹದ ದೂರು ನೀಡಿ." },
      { en: "National Consumer Helpline 1915 for guidance and complaint registration.", kn: "ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ದೂರು ನೋಂದಣಿಗೆ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ 1915." },
      { en: "The appropriate Consumer Disputes Redressal Commission when formal redress is needed.", kn: "ಔಪಚಾರಿಕ ಪರಿಹಾರ ಬೇಕಾದಾಗ ಸೂಕ್ತ ಗ್ರಾಹಕ ವಿವಾದ ಪರಿಹಾರ ಆಯೋಗ." },
    ],
    legalAidHint: { en: "A consumer complaint by itself is not a Section 12 category. You may qualify through another category, including income, disability, Scheduled Caste or Tribe status, or being a woman or child.", kn: "ಗ್ರಾಹಕ ದೂರು ಮಾತ್ರವೇ ವಿಭಾಗ 12 ರ ವರ್ಗವಲ್ಲ. ಆದಾಯ, ಅಂಗವೈಕಲ್ಯ, ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ ಅಥವಾ ಮಹಿಳೆ/ಮಗು ಎಂಬಂತಹ ಬೇರೆ ವರ್ಗದ ಮೂಲಕ ನೀವು ಅರ್ಹರಾಗಬಹುದು." },
    documents: [
      { en: "Invoice, receipt, order confirmation, warranty or guarantee records.", kn: "ಬಿಲ್, ರಸೀದಿ, ಆದೇಶ ದೃಢೀಕರಣ, ವಾರಂಟಿ ಅಥವಾ ಗ್ಯಾರಂಟಿ ದಾಖಲೆಗಳು." },
      { en: "Photographs, product details or service records showing the concern.", kn: "ಸಮಸ್ಯೆಯನ್ನು ತೋರಿಸುವ ಫೋಟೋಗಳು, ಉತ್ಪನ್ನ ವಿವರಗಳು ಅಥವಾ ಸೇವಾ ದಾಖಲೆಗಳು." },
      { en: "Complaint reference numbers and written exchanges with the seller or provider.", kn: "ದೂರು ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಮಾರಾಟಗಾರ ಅಥವಾ ಸೇವಾ ಪೂರೈಕೆದಾರರೊಂದಿಗಿನ ಬರಹದ ಸಂವಹನಗಳು." },
      { en: "A short timeline and the resolution you are seeking.", kn: "ಸಂಕ್ಷಿಪ್ತ ಕಾಲಕ್ರಮ ಮತ್ತು ನೀವು ಕೋರುವ ಪರಿಹಾರ." },
    ],
    helplineNumbers: ["1915", "15100"],
  },
  {
    id: "family-matrimonial-matters",
    title: { en: "Family and matrimonial matters", kn: "ಕುಟುಂಬ ಮತ್ತು ವೈವಾಹಿಕ ವಿಷಯಗಳು" },
    description: { en: "Understand maintenance, custody, mediation and family-law support without assuming one rule fits everyone.", kn: "ಪಾಲನೆ, ಮಕ್ಕಳ ಪಾಲುದಾರಿಕೆ, ಮಧ್ಯಸ್ಥಿಕೆ ಮತ್ತು ಕುಟುಂಬ ಕಾನೂನು ಬೆಂಬಲವನ್ನು ತಿಳಿಯಿರಿ; ಒಂದೇ ನಿಯಮ ಎಲ್ಲರಿಗೂ ಅನ್ವಯಿಸುತ್ತದೆ ಎಂದು ಊಹಿಸಬೇಡಿ." },
    image: familyImage.url,
    imageAlt: { en: "Illustration of two adults attending a calm family mediation meeting", kn: "ಶಾಂತ ಕುಟುಂಬ ಮಧ್ಯಸ್ಥಿಕೆ ಸಭೆಯಲ್ಲಿ ಪಾಲ್ಗೊಂಡಿರುವ ಇಬ್ಬರು ವಯಸ್ಕರ ಚಿತ್ರಣ" },
    topicIds: ["family", "women", "legalaid"],
    authorities: [
      { en: "The family court or other appropriate forum, depending on the issue and applicable personal law.", kn: "ವಿಷಯ ಮತ್ತು ಅನ್ವಯಿಸುವ ವೈಯಕ್ತಿಕ ಕಾನೂನಿನ ಆಧಾರದಲ್ಲಿ ಕುಟುಂಬ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಇತರ ಸೂಕ್ತ ವೇದಿಕೆ." },
      { en: "A family counselling centre or Legal Services Authority for counselling and mediation options.", kn: "ಸಲಹೆ ಮತ್ತು ಮಧ್ಯಸ್ಥಿಕೆ ಆಯ್ಕೆಗಳಿಗೆ ಕುಟುಂಬ ಸಲಹಾ ಕೇಂದ್ರ ಅಥವಾ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ." },
      { en: "Women’s support services or child-protection support where safety or welfare is involved.", kn: "ಸುರಕ್ಷತೆ ಅಥವಾ ಕಲ್ಯಾಣದ ಪ್ರಶ್ನೆಯಿದ್ದಾಗ ಮಹಿಳಾ ಬೆಂಬಲ ಸೇವೆಗಳು ಅಥವಾ ಮಕ್ಕಳ ರಕ್ಷಣಾ ಬೆಂಬಲ." },
    ],
    legalAidHint: { en: "Women and children are expressly included in Section 12(c). Other family-law applicants may qualify under a different listed category; the authority must assess the individual application.", kn: "ಮಹಿಳೆಯರು ಮತ್ತು ಮಕ್ಕಳನ್ನು ವಿಭಾಗ 12(c) ಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ. ಕುಟುಂಬ ಕಾನೂನಿನ ಇತರ ಅರ್ಜಿದಾರರು ಪಟ್ಟಿಯಲ್ಲಿರುವ ಬೇರೆ ವರ್ಗದ ಅಡಿಯಲ್ಲಿ ಅರ್ಹರಾಗಬಹುದು; ಪ್ರಾಧಿಕಾರವು ಪ್ರತ್ಯೇಕ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಬೇಕು." },
    documents: [
      { en: "Marriage, birth, identity and address records relevant to the people involved.", kn: "ಸಂಬಂಧಿತ ವ್ಯಕ್ತಿಗಳ ವಿವಾಹ, ಜನನ, ಗುರುತು ಮತ್ತು ವಿಳಾಸ ದಾಖಲೆಗಳು." },
      { en: "Income, expense, maintenance or property records relevant to the request.", kn: "ವಿನಂತಿಗೆ ಸಂಬಂಧಿತ ಆದಾಯ, ವೆಚ್ಚ, ಪಾಲನೆ ಅಥವಾ ಆಸ್ತಿ ದಾಖಲೆಗಳು." },
      { en: "Existing court papers, agreements, notices and written communications.", kn: "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ನ್ಯಾಯಾಲಯದ ದಾಖಲೆಗಳು, ಒಪ್ಪಂದಗಳು, ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಬರಹದ ಸಂವಹನಗಳು." },
      { en: "A brief record of the child’s needs and current arrangements where custody or welfare is involved.", kn: "ಪಾಲುದಾರಿಕೆ ಅಥವಾ ಕಲ್ಯಾಣದ ಪ್ರಶ್ನೆಯಿದ್ದಾಗ ಮಗುವಿನ ಅಗತ್ಯಗಳು ಮತ್ತು ಪ್ರಸ್ತುತ ವ್ಯವಸ್ಥೆಗಳ ಸಂಕ್ಷಿಪ್ತ ದಾಖಲೆ." },
    ],
    helplineNumbers: ["181", "15100"],
  },
  {
    id: "online-fraud-digital-problems",
    title: { en: "Online fraud and other common digital problems", kn: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಮತ್ತು ಇತರ ಸಾಮಾನ್ಯ ಡಿಜಿಟಲ್ ಸಮಸ್ಯೆಗಳು" },
    description: { en: "Act quickly to report financial fraud, preserve digital evidence and contact the right support.", kn: "ಆರ್ಥಿಕ ವಂಚನೆಯನ್ನು ಬೇಗ ದೂರು ನೀಡಿ, ಡಿಜಿಟಲ್ ಪುರಾವೆಗಳನ್ನು ಉಳಿಸಿ ಮತ್ತು ಸೂಕ್ತ ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ." },
    image: cyberImage.url,
    imageAlt: { en: "Illustration of a woman using a protected phone while a helper calls cyber-fraud support", kn: "ಸಹಾಯಕರು ಸೈಬರ್ ವಂಚನೆ ಬೆಂಬಲಕ್ಕೆ ಕರೆ ಮಾಡುತ್ತಿರುವಾಗ ರಕ್ಷಿತ ಫೋನ್ ಬಳಸುತ್ತಿರುವ ಮಹಿಳೆಯ ಚಿತ್ರಣ" },
    topicIds: ["cyber", "consumer", "legalaid"],
    authorities: [
      { en: "Cyber-fraud helpline 1930 and your bank or payment provider for immediate financial reporting.", kn: "ತಕ್ಷಣದ ಆರ್ಥಿಕ ವಂಚನೆ ದೂರುಗಳಿಗೆ ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ 1930 ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಸೇವಾ ಪೂರೈಕೆದಾರ." },
      { en: "The appropriate cybercrime or police channel for the incident.", kn: "ಘಟನೆಗೆ ಸೂಕ್ತ ಸೈಬರ್ ಅಪರಾಧ ಅಥವಾ ಪೊಲೀಸ್ ಮಾರ್ಗ." },
      { en: "The seller or consumer-support route when the problem concerns an online purchase or service.", kn: "ಆನ್‌ಲೈನ್ ಖರೀದಿ ಅಥವಾ ಸೇವೆಗೆ ಸಂಬಂಧಿಸಿದ ಸಮಸ್ಯೆಯಾಗಿದ್ದರೆ ಮಾರಾಟಗಾರ ಅಥವಾ ಗ್ರಾಹಕ ಬೆಂಬಲದ ಮಾರ್ಗ." },
    ],
    legalAidHint: { en: "Online fraud is not itself a standalone Section 12 category. You may qualify through another listed category, such as being a woman or child, disability, Scheduled Caste or Tribe status, custody or income.", kn: "ಆನ್‌ಲೈನ್ ವಂಚನೆ ಸ್ವತಃ ವಿಭಾಗ 12 ರ ಪ್ರತ್ಯೇಕ ವರ್ಗವಲ್ಲ. ಮಹಿಳೆ/ಮಗು, ಅಂಗವೈಕಲ್ಯ, ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ, ಕಸ್ಟಡಿ ಅಥವಾ ಆದಾಯದಂತಹ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಬೇರೆ ವರ್ಗದ ಮೂಲಕ ನೀವು ಅರ್ಹರಾಗಬಹುದು." },
    documents: [
      { en: "Transaction IDs, bank statements, receipts and the date and time of events.", kn: "ವಹಿವಾಟಿನ ಸಂಖ್ಯೆಗಳು, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು, ರಸೀದಿಗಳು ಮತ್ತು ಘಟನೆಗಳ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ." },
      { en: "Screenshots, messages, call details, account names, phone numbers or payment identifiers.", kn: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ಸಂದೇಶಗಳು, ಕರೆ ವಿವರಗಳು, ಖಾತೆ ಹೆಸರುಗಳು, ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳು ಅಥವಾ ಪಾವತಿ ಗುರುತಿಸುವಿಕೆಗಳು." },
      { en: "Complaint references from the bank, payment provider, helpline or police.", kn: "ಬ್ಯಾಂಕ್, ಪಾವತಿ ಸೇವಾ ಪೂರೈಕೆದಾರ, ಸಹಾಯವಾಣಿ ಅಥವಾ ಪೊಲೀಸರ ದೂರು ಉಲ್ಲೇಖಗಳು." },
      { en: "Order and seller records where an online purchase is involved.", kn: "ಆನ್‌ಲೈನ್ ಖರೀದಿ ಇದ್ದರೆ ಆದೇಶ ಮತ್ತು ಮಾರಾಟಗಾರರ ದಾಖಲೆಗಳು." },
    ],
    helplineNumbers: ["1930", "15100"],
    urgent: {
      title: { en: "Has money just been taken?", kn: "ಈಗಷ್ಟೇ ಹಣ ಕಳೆದುಹೋಗಿದೆಯೇ?" },
      text: { en: "Call 1930 promptly and inform your bank or payment provider. Preserve the transaction details; early reporting can be important.", kn: "ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ತಿಳಿಸಿ. ವಹಿವಾಟಿನ ವಿವರಗಳನ್ನು ಉಳಿಸಿ; ಬೇಗ ದೂರು ನೀಡುವುದು ಮುಖ್ಯವಾಗಬಹುದು." },
    },
  },
];
