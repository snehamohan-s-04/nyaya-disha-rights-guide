# Legal Updates — minimal first-release plan

## Scope

Build the existing `/legal-updates` page into a functional public listing using manually curated, verified data. No Lovable Cloud, database, staff login, admin dashboard, in-app review queue, RSS discovery or scheduled jobs in this phase.

The current page is a bilingual placeholder, already linked from navigation and the footer. Reuse the existing navy, gold and cream design, typography, shared layout, language switch and UI controls.

## 1. Curated update data

Create a dedicated bilingual data structure, independent of My Categories, with:
- Stable ID, English/Kannada headline and independently written short summary.
- Development category, jurisdiction/court and Karnataka relevance.
- Verified source publication date; decision, notification or effective dates separately where relevant and confirmed.
- Publisher, exact original URL and source type: **Official legal document**, **Official announcement** or **News report**.
- Verification date and optional supporting official-document references.

Keep private reviewer notes out of public data. No fabricated examples, placeholder news, guessed dates or invented URLs.

## 2. Genuine initial content and manual verification

Research a small selection of real, recent or important India-wide and Karnataka-specific developments. Coverage is not limited to the eight categories and may include Supreme Court/High Court decisions, laws, amendments, notifications, legal aid and citizen-related news.

Use genuine original sources from the Supreme Court, Karnataka High Court, India Code, e-Gazette, NALSA, KSLSA, PIB and reputable legal publishers as appropriate. Do not assume every source offers accessible material.

Before an entry enters the published data, a human reviewer must:
1. Open and inspect the exact original report/document, not a search snippet or generic homepage.
2. Confirm authenticity, publication date, relevant identifiers, jurisdiction and the actual legal development.
3. Distinguish reporting from official documents, proposed from enacted law, and enactment from commencement.
4. Check English/Kannada accuracy and independently written summaries; do not copy full copyrighted articles or bypass paywalls.
5. Confirm the original link works and record verification outside the public bundle.

Only signed-off entries are added through a code change and published release. Unverifiable candidates are excluded, not displayed as news. Include both India-wide and Karnataka material before release; if access prevents verification, report the limitation rather than fabricate coverage. Do not promise a fixed entry count before research.

## 3. Public page

Display readable update cards with bilingual headline/summary, publication date, category/jurisdiction, publisher, source-type label and original-source link opening in a new tab.

Provide:
- **Latest**, **Supreme Court**, **Karnataka**, **New Laws** and **Notifications** filters.
- A category selector for other High Court decisions, legal aid and citizen-related news.
- Search across headline, summary, publisher and category in English/Kannada.
- Newest source publication date first, stable ordering and paginated results.
- Shareable, refresh-safe search/filter parameters and a clear no-results state.

Use separate metadata so Karnataka and development-type filters can overlap. Never use NyayaDisha's release date to make an old judgment appear recent.

## 4. Code structure and future readiness

- Keep `/legal-updates` as its existing public leaf with page-specific metadata.
- Add a typed curated data module, focused listing/filter components and pure search/filter/sort helpers.
- Keep data access behind a small browser-safe interface so a future backend can replace the curated source without rebuilding the public page.
- Reuse the existing bilingual context and controls; extend only the required translation labels.
- Leave the shared placeholder, other pages, official resource links, navigation, category guides, quizzes, FAQs and bookmarks unchanged.

Future staff approval, database storage and automatic discovery are deferred; no dormant authentication or ingestion system will be built now.

## 5. Verification and completion

- Add tests for concrete filtering, bilingual search, date ordering, pagination and invalid search parameters.
- Check every new source link individually and verify new-tab opening; no site-wide audit.
- Check real entries in both languages, desktop/mobile layouts, refresh/back navigation and existing page navigation.
- Run relevant regression tests and check preview diagnostics.

## Complexity and limitations

**Moderate:** approximately 2–4 working days of implementation, plus source research and human translation/review time. This is an indicative effort estimate, not a delivery guarantee.

Content changes require a code update and a published release. There is no real-time feed or in-app editorial access. Sources may be inaccessible or change after verification; later corrections require manual review. Coverage is curated, not exhaustive, and summaries are legal awareness rather than individual advice or official translations.

**Approval authorises only this frontend-only first release. No application code changes until approval.**
