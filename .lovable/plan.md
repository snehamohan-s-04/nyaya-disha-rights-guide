# NyayaDisha Legal Updates — implementation plan

## 1. Existing project: confirmed findings

- `/legal-updates` is already a separate page with its own title and search/share metadata. It currently displays the shared bilingual placeholder, not news listings.
- Legal Updates is already linked from desktop/mobile navigation and the footer. No navigation redesign is necessary.
- The root layout supplies the header, footer and English/Kannada context. Central design tokens preserve navy, gold and cream, with Public Sans, Source Serif 4 and Noto Sans Kannada.
- TanStack Start/Router, a shared QueryClient, reusable UI controls and Vitest routing/resource tests are available.
- The inspected source has no update discovery, review queue, staff authentication, database integration or scheduled ingestion implementation. Project context confirms Lovable Cloud is not connected. These will not be assumed to exist.

**Planning only:** no application changes, service activation, imports or publication before approval.

## 2. Recommended approach and current-project alternative

**Recommended initial release: manually curated updates with a Cloud-backed human review workflow.** Add automatic discovery only as a separately approved later phase.

| Capability | Current project without Cloud | With Lovable Cloud |
|---|---|---|
| Bilingual cards, filters, source labels and links | Yes | Yes |
| Curated entries | Reviewed data added through code and a published release | Managed through a staff page |
| Human approval | Offline sign-off before each release | Enforced permissions and recorded decisions |
| Private queue and secure staff login | No | Yes |
| Editorial changes without a code release | No | Yes |
| Automatic discovery and monitoring | No | Cloud plus configured scheduler/source access |

A frontend-only release is a viable alternative but must not pretend to offer secure in-app approval. Public readers need no accounts. Cloud activation and any paid/source/scheduler connections require separate approval.

## 3. Public page and filtering

Replace only the Legal Updates placeholder with a listing that reuses existing section heading styles, cards, controls, spacing and colour tokens. Preserve shared navigation, footer and language switching.

Each entry shows:
- Original concise headline in English and Kannada.
- Verified date, explicitly identified as decision date, notification date or report publication date.
- Development category and jurisdiction/court, including Karnataka where applicable.
- Independently written short summary, approximately 60–100 words, explaining what changed and its citizen relevance without individual legal advice.
- Publisher/source, source-type label and exact original article/document link, opening in a new tab.
- Last reviewed date; effective date or legal-status qualification only where supported by evidence.

Distinguish **Official legal document**, **Official announcement** and **News report**. An official press release is not the same as an operative law or court judgment. Where available, a news entry also links to its supporting official document with separate attribution.

### Requested filters
- **Latest:** all published updates, newest verified development/report date first with a stable tie-breaker. A new NyayaDisha publication must not make an old judgment appear newly decided.
- **Supreme Court:** Supreme Court judgments and orders.
- **Karnataka:** Karnataka High Court decisions, state laws/notifications and Karnataka-specific legal-aid developments.
- **New Laws:** enacted laws and amendments; proposed bills must remain explicitly labelled as proposals.
- **Notifications:** notifications, rules, circulars and related official announcements, accurately classified.
- A category selector also exposes High Court decisions, legal aid and citizen-related legal news.

Keep taxonomy independent of My Categories. Karnataka and update-type filters can overlap. Preserve filters in validated page search parameters for sharing, refresh and browser back. Use paginated results, a clear no-results state and a truthful empty state when nothing is approved. No fabricated examples or filler dates.

## 4. Coverage and reliable-source policy

Cover developments beyond the eight categories: constitutional questions, criminal/civil procedure, access to justice, welfare, disability, environment, housing, digital rights, public administration and other citizen-relevant issues across India.

| Proposed sources | Purpose and verification |
|---|---|
| Supreme Court of India | Exact judgments/orders; verify case identity, decision date and disposition |
| High Court of Karnataka and other official High Court sites | Exact decisions/notices, correct court and jurisdiction |
| India Code | Exact Acts and statutory text; do not infer commencement from an upload date |
| e-Gazette and official state gazettes | Laws, amendments, rules and notifications; verify issuing authority, identifiers and commencement provisions |
| NALSA and KSLSA | Legal-aid schemes/notices; verify date, scope and current validity |
| PIB and official departments | Government announcements; corroborate operative legal claims with the relevant instrument |
| Reputable legal publishers, such as LiveLaw or Bar & Bench | Attributed reports and context; approve publisher, respect access/licensing and corroborate legal claims where possible |

These are source candidates, **not verified feed URLs or verified news items**. Before using one, confirm ownership, exact destination, accessibility and permitted reuse. HTTP success alone is insufficient: check the actual document/report. Search snippets and generic homepages are not substitutes for the original item.

Never invent dates, judgments, identifiers or URLs. Uncheckable items remain private or are rejected. A report without an accessible official document may be published only as attributed reporting when the reviewer can verify the original report and its limited claims; otherwise hold it. Never portray reporting as a verified court holding.

## 5. Human verification and approval

### Proposed roles
- **Editor:** creates candidates, writes bilingual summaries and submits; cannot publish.
- **Authorised reviewer:** checks evidence and the current revision; approves, rejects or requests changes.
- **Administrator:** assigns/revokes roles and publishes approved revisions or withdraws entries. A reviewer may also receive explicit publishing permission.

Roles are assigned securely, never through public signup or browser settings. The owner identifies the initial staff account during implementation; it is provisioned securely. Public visitors see published records only.

```text
Candidate → Draft → Pending review → Approved → Published
                       ↓
                Changes requested / Rejected

Published → revised draft → new review → replacement publication
Published → Withdrawn
```

Reviewer checklist:
1. Open the actual original source; confirm authenticity, content match and working destination.
2. Verify headline, source/decision date, case or notification identifiers, court and jurisdiction.
3. Check what was actually decided/notified: final versus interim, proposed versus enacted, and enacted versus commenced. Do not imply nationwide applicability for a state rule.
4. Check apparent corrections, stays or superseding material in available sources; do not promise exhaustive legal research.
5. Ensure a neutral, accurate, independently written summary with attribution and no unsupported legal advice.
6. Review English and Kannada, especially terminology, names and dates.
7. Check copyright and privacy: no complete copied articles, paywall bypass, unnecessary personal details or protected identities.

Record reviewer identity, checked time, evidence references and a decision note privately. Publication requires mandatory metadata, an exact valid source link, both reviewed language versions and approval of the **current revision**. Proposed safeguard: authors cannot approve their own submissions; an administrator can review an item they did not author.

Changes invalidate the affected revision's approval. A published entry's changes create a new draft; the previously approved version remains visible until a replacement is approved, unless withdrawn. Keep a private audit trail and a public correction note for material corrections. Withdraw unsafe information immediately.

Without Cloud, apply this same checklist offline and include only signed-off entries in the shipped data, retaining private reviewer confirmation outside the public bundle. This is a manual publishing process, not database-enforced approval.

## 6. Optional automatic discovery — later phase

Automation creates **private candidates only**, never approvals or public updates.

Required additions:
- Lovable Cloud database and the authenticated editorial workflow.
- An individually verified catalogue of RSS feeds or permitted APIs. Feed existence, exact URLs, licences and reliability are not yet confirmed; do not assume every official site supplies RSS.
- A separately configured scheduler, such as Inngest, invoking a signed ingestion endpoint. Start with daily discovery, subject to source limits and reviewer capacity.
- Server-side retrieval/parsing, bounded requests, duplicate detection using canonical URL/feed or document identifiers, retries and ingestion logs.
- Candidate provenance and discovery timestamps; discovery time cannot substitute for an unknown event/report date.
- Monitoring for failed/stale feeds, access errors and parsing changes; manual submission remains the fallback.

No login/paywall scraping, CAPTCHA bypass, certificate bypass or invented replacement links. AI drafting/translation is not needed initially; if separately added later, its output is an unverified draft requiring human review. Automatic legal conclusions are excluded.

## 7. Technical implementation details

### Frontend
- Keep `src/routes/legal-updates.tsx` as the public leaf and update its page-specific metadata.
- Add focused update-card/filter components and a bilingual model. Do not alter `SectionPlaceholder` used by other pages.
- Extend UI dictionaries and reuse semantic design tokens, existing controls and language context; no global styling changes.
- Keep the update taxonomy separate from citizen-topic data. Leave guide content, FAQs, quizzes, bookmarks, navigation and existing official links unchanged.
- Frontend-only option: a dedicated curated data module with genuine approved records, initially empty if none pass review.

### Cloud-backed workflow
- Proposed tables: updates, revision content, revision source references, review decisions, private audit events and a separate user-role table. Source catalogue/ingestion-run tables belong to the optional discovery phase.
- Model publisher/source type, exact URL, jurisdiction, identifiers, development/report/effective dates, bilingual headline/summary, status, revision number and approval/publication timestamps separately.
- Server-enforced permissions and database row policies protect unpublished revisions, evidence and role management. Staff have explicit private read paths; public reads expose only published revisions and safe fields.
- Use authenticated TanStack server functions for editorial operations, server input validation and atomic approval/publication transitions so approval cannot apply to a different revision.
- Add protected editorial routes and staff sign-in only; preserve existing CSRF/error middleware when registering bearer attachment. Keep the public page accessible without login.
- Use existing QueryClient with route loaders and bounded, ordered list reads. Private loaders call authenticated functions behind the staff layout.
- Scheduled ingestion, if approved, uses signature-verified server routes, server-only credentials and runtime-compatible fetch/XML tools. No server-side browser/native PDF dependencies assumed.

## 8. Estimated complexity and delivery stages

Indicative engineering effort, not guaranteed delivery dates; editorial research, translation and source-access waiting are additional.

| Stage | Deliverable | Complexity / estimate |
|---|---|---|
| A | Public listing, bilingual model, filters and tests | Moderate; 2–4 working days |
| B | Cloud, staff access, revision-based review, publishing and audit trail | High; additional 5–9 working days |
| C | Small verified feed/API set, scheduler, candidate ingestion and monitoring | High; additional 3–7 working days after source access is confirmed |

**Recommended first release: A + B with manual entry.** Stage C needs separate approval. A alone works without Cloud, but content changes require code releases and offline sign-off. Initial content is limited to genuinely verifiable items, with no promised entry count or coverage quota.

## 9. Acceptance checks and limitations

Tests and verification:
- Ensure unpublished, rejected, withdrawn and unapproved revisions cannot appear publicly, including direct reads.
- Test unauthorised writes/role changes, self-approval prevention, bilingual completeness, revision invalidation and atomic publication.
- Test date ordering, overlapping filters, pagination and refresh-safe filter parameters.
- Exercise a real staff flow with genuine evidence: enter, submit, review under a different authorised account, publish and read back publicly; verify correction/withdrawal too.
- Verify each new original-source link before publication and new-tab behaviour. No repeat site-wide resource audit.
- Check desktop/mobile, long Kannada text, keyboard operation, language switching, empty/error states, existing navigation and relevant regression tests/preview diagnostics.

Important limitations:
- A curated legal-awareness feed cannot guarantee exhaustive or real-time coverage or personalised legal advice.
- Human review/translation capacity controls publishing speed. Automation does not remove this requirement.
- Official sources may be unavailable, scanned, undated or moved. Hold inadequate evidence privately.
- Links can break after publication. Later periodic checks flag issues for human correction, not invented substitutions or silent historical rewrites.
- Cloud usage, scheduling and publisher access may cost money; exact prices depend on chosen services and usage and are not yet verified.
- Editorial summaries/translations are not official translations. Reporting, legal instruments and laws in force remain distinguishable.
- No invented seed records or public demonstration news. An empty verified list is preferable to false information.

## Approval boundary

Approval permits the recommended manual release (A + B), subject to separate Cloud activation permission. It does not authorise automatic discovery, subscriptions, paid connectors, a site-wide audit or unrelated redesign. The frontend-only alternative can be selected before implementation. No application code has been changed for this request.
