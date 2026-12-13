# Minimal plan: Combined Legal Aid Navigator

## What exists now

- There is no Navigator route or image library yet.
- The project already provides bilingual topic rights and steps, audited official resources, helplines, legal-aid information, bookmarks, responsive navigation, and the navy/gold/cream design system.
- The feature can therefore be frontend-only, using the current React/TanStack Router structure and existing components. No database, login, chatbot, quiz, eligibility calculator, or new runtime package is needed.

## 1. Add a focused, image-led entry page

- Add `/legal-aid-navigator` as a separate leaf route with page-specific metadata.
- Add one navigation entry using the existing desktop **More** menu and mobile navigation pattern; do not rearrange existing navigation or redesign the homepage.
- Display eight large, consistent editorial-style situation cards: women’s rights/domestic safety, workplace/unpaid wages, land/property, children, senior citizens, consumer complaints, family/matrimonial matters, and online fraud/other common digital problems.
- Each card will contain a real image, an HTML-rendered bilingual title and short description, and a clear “View action map” link. Text will not be baked into images.
- Create exactly eight custom images—one final image per situation—with no duplicate or speculative generation batches. Use one consistent Indian editorial style, accessible alternative text, responsive crops, lazy loading, and the existing Lovable asset pipeline. Reuse every accepted render and regenerate only for a clear situation or quality mismatch.

## 2. Add a shareable Legal Action Map for each situation

- Add `/legal-aid-navigator/$situationId` as a separate dynamic leaf route so every selection supports direct opening, refresh, browser back, and sharing.
- Present a visual, numbered path with six clearly labelled sections: **Your rights → Practical actions → Authorities/support → Legal aid possibilities → Useful documents → Official contacts/resources**.
- Use semantic headings and an ordered list beneath the visual treatment, with mobile-friendly vertical connections rather than a cramped flowchart. Include a prominent emergency action only where the existing guide supports it.
- Reuse existing topic content and audited resource destinations through references rather than copying guides. Add only the small bilingual mapping/document-checklist data needed to combine them into a situation-specific journey.
- Strengthen **Legal aid possibilities** in every map with a bilingual eligibility explainer covering all statutory categories under Section 12 of the Legal Services Authorities Act, 1987, checked against the official Act. Add Karnataka’s applicable income criteria only when the exact current thresholds and scope are verified from KSLSA or another official government source; otherwise omit income figures rather than infer them.
- Explain that the reader **may be eligible**, how the categories relate to their situation, and how to obtain confirmation and apply through the District/State Legal Services Authority, KSLSA, or NALSA. Never provide a definitive eligibility decision. Keep the existing legal-information disclaimer and distinguish official contacts from general guidance.
- Provide “Choose another situation,” links into the relevant existing detailed guides, and verified external support links opening safely in a new tab.

## 3. Keep the implementation small

- Add one bilingual Navigator data module, one reusable situation-card component, one action-map component, two route files, image asset references, translations, and focused tests.
- Preserve all My Categories pages, topic guides, quizzes, FAQs, bookmarks, Legal Updates, helplines, footer content, routes, and existing visual tokens.
- Do not add backend integration, automatic recommendations, account storage, trackers, animation libraries, or a site-wide content/link audit.

## 4. Verify before completion

- Test that all eight cards resolve to valid maps and that every referenced topic/resource exists.
- Check all eight journeys, direct URLs, refresh/back navigation, English/Kannada switching, keyboard focus, meaningful image alternatives, and mobile/desktop layouts without overflow.
- Run the existing test suite and inspect Preview diagnostics; confirm images load and official links retain their audited destinations.

## Complexity and limitations

**Moderate frontend work.** The main effort is producing eight consistent images and carefully mapping/reviewing bilingual content, not application infrastructure. The first release will offer curated general guidance, not personalised legal advice, a diagnosis, or an eligibility decision. Image generation is the only likely additional credit-heavy step; no extra dependencies are planned.
