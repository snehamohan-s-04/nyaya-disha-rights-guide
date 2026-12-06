# NyayaDisha — complete Official Resources audit

Checked: **6 December 2026 (UTC)**.

**Historical audit:** superseded by [the India Code migration repair report](official-resource-migration-audit.md), which restores verified new-portal records and updates the totals to 35 verified / 5 review-only resources.

## Scope and result

- All **8 citizen categories**, **26 category-to-topic entries**, and **15 distinct topic detail pages** audited, including the traffic guide accessible outside category cards.
- Also audited shared footer resources, Helplines resource cards, all 6 helpline website references, and the Legal Help button.
- Original inventory: **43 source link entries** (32 topic resources + 4 shared resources + 6 helpline websites + 1 Legal Help button). Shared resources are counted once in source even though they appear on multiple screens.
- **32 old link entries removed/replaced** (25 distinct old URLs).
- **42 new working link entries added**; **11 previously existing entries retained only after successful live testing and topic matching**.
- Final catalogue: **33 distinct tested official destinations**, plus **7 review-only resources with no clickable URL**.
- Guide text, category membership, card layout, navigation, language switching, phone numbers, and Knowledge Check quizzes were preserved.

## Verification standard

Each clickable destination was opened using a live, zero-cache website fetch. The rendered page or extracted PDF text was inspected for the named Act, Rules, scheme, service or authority; a successful HTTP response alone was not considered verification. Soft 404s, access-denied pages, service-unavailable pages, empty pages and TLS failures were rejected. Selected document evidence is recorded in `docs/official-resource-evidence.json`.

India Code was prioritised, including the requested `https://www.indiacode.gov.in/`. That domain failed TLS checks in both the fetch service and Chromium. Old `indiacode.nic.in` links also failed live access checks. No security bypass was used, no domain paths were guessed, and no India Code link is labelled verified. Tested government, commission and legal-services alternatives are used instead.

Published Acts and Rules are official source texts, not a guarantee of a fully consolidated edition or a legal opinion about commencement/applicability. The labour resources include the current government employer handbook and Social Security Code maternity provisions; older Maternity Benefit Act PDFs were not added as current-law substitutes. State-specific support pages are labelled by authority and are not presented as Karnataka procedures.

## Categories and topic pages audited

| Category | Existing topic pages |
|---|---|
| Common Citizens | Basic Citizen & Constitutional Rights, Consumer Rights, Police-Related Matters, Cybercrime & Online Fraud |
| Women | Women's Rights & Safety, Family-Related Matters, Property & Rental Issues, Free Legal Aid |
| Children | Child Safety & Protection, Student Rights, Free Legal Aid |
| Senior Citizens | Senior Citizen Support, Property & Rental Issues, Free Legal Aid |
| Students | Student Rights, Cybercrime & Online Fraud, Consumer Rights |
| Workers | Workplace Rights, Women's Rights & Safety, Free Legal Aid |
| Farmers | Farmers’ Rights & Plant Varieties, Consumer Rights, Property & Rental Issues |
| Businesses & Companies | Small Business & Delayed Payments, Consumer Rights, Workplace Rights |

Additional site-wide topic: **Traffic & Vehicle Issues** (`/my-categories/traffic`).

## Final resources by topic

### Basic Citizen & Constitutional Rights
Page: `/my-categories/constitutional`

- [Constitution of India (2026) — Legislative Department](https://www.legislative.gov.in/static/uploads/2025/07/95ef471035ee0b5e4e5b1cac3d3584c1.pdf) — tested and topic matched.

### Cybercrime & Online Fraud
Page: `/my-categories/cyber`

- [Information Technology Act, 2000 — MeitY](https://www.meity.gov.in/static/uploads/2024/03/ITbill_2000.pdf) — tested and topic matched.
- **Needs manual review:** National Cyber Crime Reporting Portal (no active link).

### Consumer Rights
Page: `/my-categories/consumer`

- [Consumer Protection Act, 2019 — Department of Consumer Affairs](https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf) — tested and topic matched.
- [National Consumer Helpline — complaints and contact options](https://consumerhelpline.gov.in/public/about) — tested and topic matched.

### Women's Rights & Safety
Page: `/my-categories/women`

- [POSH Act, 2013 — Ministry of Women and Child Development](https://wcd.gov.in/documents/uploaded/1710219823.pdf) — tested and topic matched.
- [Protection of Women from Domestic Violence Act, 2005 — MWCD](https://wcd.gov.in/documents/uploaded/1710219616.pdf) — tested and topic matched.
- [Code on Social Security, 2020 — maternity benefits (Chapter VI)](https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf) — tested and topic matched.
- [Women Helpline 181 — MWCD](https://wcd.gov.in/offerings/women--helpline--scheme) — tested and topic matched.
- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.

### Student Rights
Page: `/my-categories/students`

- [Right to Education Act, 2009 — NCPCR](https://ncpcr.gov.in/public/viewPdf/165648731362bbfd919b782_right-of-children-to-free-and-compulsory-education-act-2009.pdf) — tested and topic matched.
- [Right to Education Rules, 2010 — NCPCR](https://ncpcr.gov.in/public/viewPdf/165648735562bbfdbb1b959_right-of-children-to-free-and-compulsory-education-rules-2010-english-and-hindi.pdf) — tested and topic matched.
- [National Anti-Ragging complaint portal and helpline](https://www.antiragging.in/) — tested and topic matched.
- [UGC Anti-Ragging Regulations, 2009 — official circular and regulations](https://antiragging.in/assets/pdf/annexure/Annexure-I.pdf) — tested and topic matched.
- **Needs manual review:** National Cyber Crime Reporting Portal (no active link).

### Workplace Rights
Page: `/my-categories/workplace`

- [Code on Wages, 2019 — Ministry of Labour and Employment](https://www.labour.gov.in/static/uploads/2025/06/c328da14bbb15fc4ad571dc33e7a4ab3.pdf) — tested and topic matched.
- [Occupational Safety, Health and Working Conditions Code, 2020](https://www.labour.gov.in/static/uploads/2025/07/e0971b414d2951d58dd958ecec9c8c09.pdf) — tested and topic matched.
- [Code on Social Security, 2020 — maternity benefits (Chapter VI)](https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf) — tested and topic matched.
- [Labour-code compliance handbook for employers — Central Government sphere](https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf) — tested and topic matched.
- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.

### Property & Rental Issues
Page: `/my-categories/property`

- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.
- [Karnataka Legal Services Authority — Acts and Rules](https://karnataka.nalsa.gov.in/acts-and-rules/) — tested and topic matched.
- **Needs manual review:** Hindu Succession Act, 1956 — current consolidated text (where applicable) (no active link).
- **Needs manual review:** Karnataka land records — local property and land services (no active link).

### Police-Related Matters
Page: `/my-categories/police`

- [Bharatiya Nagarik Suraksha Sanhita, 2023 — NCRB](https://www.ncrb.mha.gov.in/uploads/SankalanPortal/DownloadPDF/BNSS2023.pdf) — tested and topic matched.
- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.
- **Needs manual review:** Karnataka Police — FIR information and copy service (no active link).

### Traffic & Vehicle Issues
Page: `/my-categories/traffic`

- [Motor Vehicles Act, 1988 — Parivahan](https://sarathi.parivahan.gov.in/sarathicms/api/v1/get-resource/VnNmVWpLTGdwSGpib001NHNyMnMxRVRYbiszV281MFpzandIMno1WXFjaz0=) — tested and topic matched.
- **Needs manual review:** Emergency Response Support System — 112 website (no active link).

### Family-Related Matters
Page: `/my-categories/family`

- [Hindu Marriage Act, 1955 — official statutory text (where applicable)](https://igrsup.gov.in/prernadoc/Adhiniyam/pdfMarriage/hinduMarriageAct.pdf) — tested and topic matched.
- [Bharatiya Nagarik Suraksha Sanhita, 2023 — NCRB](https://www.ncrb.mha.gov.in/uploads/SankalanPortal/DownloadPDF/BNSS2023.pdf) — tested and topic matched.
- [Protection of Women from Domestic Violence Act, 2005 — MWCD](https://wcd.gov.in/documents/uploaded/1710219616.pdf) — tested and topic matched.
- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.

### Free Legal Aid
Page: `/my-categories/legalaid`

- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.
- [Legal Services Authorities Act, 1987 — NALSA](https://cdnbbsr.s3waas.gov.in/s32e45f93088c7db59767efef516b306aa/uploads/2025/04/202504081796627129.pdf) — tested and topic matched.
- [Karnataka Legal Services Authority — Acts and Rules](https://karnataka.nalsa.gov.in/acts-and-rules/) — tested and topic matched.

### Child Safety & Protection
Page: `/my-categories/child-safety`

- [POCSO — NCPCR Acts, Rules and child-protection guidance](https://www.ncpcr.gov.in/public/pocso) — tested and topic matched.
- [Juvenile Justice (Care and Protection of Children) Act, 2015 — CARA](https://cara.wcd.gov.in/pdf/jj%20act%202015.pdf) — tested and topic matched.
- [Child and Adolescent Labour (Prohibition and Regulation) Act, 1986](https://www.labour.gov.in/static/uploads/2025/06/2e8a5a3a8a785a9a96569af94290aee7.pdf) — tested and topic matched.
- [Mission Vatsalya — child protection and Child Helpline 1098](https://wcd.gov.in/offerings/mission-vatsalya-scheme) — tested and topic matched.
- [Right to Education Act, 2009 — NCPCR](https://ncpcr.gov.in/public/viewPdf/165648731362bbfd919b782_right-of-children-to-free-and-compulsory-education-act-2009.pdf) — tested and topic matched.

### Senior Citizen Support
Page: `/my-categories/senior-support`

- [Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — APSLSA](https://cdnbbsr.s3waas.gov.in/s39b6309f409265da22b33fecebd858e04/uploads/2025/09/20250926292846188.pdf) — tested and topic matched.
- [NALSA Legal Services to Senior Citizens Scheme, 2016](https://haryana.nalsa.gov.in/scheme/nalsa-legal-services-to-senior-citizens-scheme-2016-2/) — tested and topic matched.
- [NALSA — free legal aid, eligibility and applications](https://nalsa.gov.in/legal-aid/) — tested and topic matched.

### Farmers’ Rights & Plant Varieties
Page: `/my-categories/farmer-rights`

- [Protection of Plant Varieties and Farmers’ Rights Act, 2001 — PPV&FR Authority](https://plantauthority.gov.in/sites/default/files/ppvfract2001.pdf) — tested and topic matched.
- [PPV&FR Authority — Act and official guidance](https://plantauthority.gov.in/protection-plant-varieties-and-farmers-rights-act-2001) — tested and topic matched.
- [PM-KISAN — check beneficiary status](https://pmkisan.gov.in/beneficiarystatus_new.aspx) — tested and topic matched.
- **Needs manual review:** Karnataka land records — local property and land services (no active link).

### Small Business & Delayed Payments
Page: `/my-categories/msme-payment`

- [MSME Development Act, 2006 — Development Commissioner, MSME](https://www.dcmsme.gov.in/msmed2006.pdf) — tested and topic matched.
- [MSME Samadhaan — official delayed-payment guidance](https://ramp.msme.gov.in/ramp/RAMP-initiative/msme-samadhaan/msme-samadhaan) — tested and topic matched.
- [MSME delayed-payment provisions and Facilitation Council guidance](https://ramp.msme.gov.in/ramp/sites/default/files/2026-05/msefc.pdf) — tested and topic matched.
- [Labour-code compliance handbook for employers — Central Government sphere](https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf) — tested and topic matched.
- [National Consumer Helpline — complaints and contact options](https://consumerhelpline.gov.in/public/about) — tested and topic matched.
- **Needs manual review:** MSME Samadhaan — filing portal and FAQs (no active link).

## Manual review list

| Resource | Candidate tested (not exposed as an active link) | Reason / fallback |
|---|---|---|
| National Cyber Crime Reporting Portal | `https://cybercrime.gov.in` | The official reporting portal timed out or could not connect during live tests. |
| Emergency Response Support System — 112 website | `https://112.gov.in` | The official website could not connect during live tests; phone links are unchanged. |
| India Code — official legislation catalogue | `https://www.indiacode.gov.in/` | The requested current domain failed TLS certificate checks in both fetch and Chromium; no security bypass was used. |
| Hindu Succession Act, 1956 — current consolidated text (where applicable) | `https://www.indiacode.nic.in/handle/123456789/1713` | India Code was unreachable; accessible alternative scans were not confirmed to include the 2005 amendments. NALSA assistance remains available. |
| Karnataka land records — local property and land services | `https://landrecords.karnataka.gov.in/service3` | Karnataka land-record and Revenue Commissionerate pages could not connect during live tests. |
| Karnataka Police — FIR information and copy service | `https://ksp.karnataka.gov.in/page/Crime/FIR+Cases/en` | The official police FIR information and copy-service pages could not connect; the tested BNSS document remains available. |
| MSME Samadhaan — filing portal and FAQs | `https://samadhaan.msme.gov.in/MyMsme/MSEFC/FAQ.aspx` | The filing/FAQ host closed or reset connections in live fetch and browser tests; tested Ministry guidance is available. |

The stand-alone MWCD child-helpline URL also failed TLS, but it is **not unresolved**: the tested Mission Vatsalya page explicitly documents child protection, Child Helpline 1098 and integration with 112. The old Childline spotlight page was a soft 404 and was removed. Senior-support Act and NALSA scheme links are working; the Social Justice server returned a service-unavailable page and was not used.

## Old link entries removed/replaced

| Location | Old URL |
|---|---|
| constitutional | `https://www.indiacode.nic.in/handle/123456789/15240?lang=en&locale=en` |
| cyber | `https://www.indiacode.nic.in/handle/123456789/1999` |
| cyber | `https://cybercrime.gov.in` |
| consumer | `https://www.indiacode.nic.in/handle/123456789/15256?locale=en` |
| women | `https://www.indiacode.nic.in/handle/123456789/2104` |
| women | `https://www.indiacode.nic.in/handle/123456789/2021` |
| students | `https://www.indiacode.nic.in/handle/123456789/2086` |
| students | `https://www.ugc.gov.in/regulations/UGC_Regulations_Student` |
| workplace | `https://www.indiacode.nic.in/handle/123456789/15793` |
| property | `https://www.indiacode.nic.in/handle/123456789/1713` |
| police | `https://www.indiacode.nic.in/handle/123456789/20099` |
| traffic | `https://www.indiacode.nic.in/handle/123456789/1798` |
| traffic | `https://112.gov.in` |
| family | `https://www.indiacode.nic.in/handle/123456789/1560` |
| legalaid | `https://www.indiacode.nic.in/handle/123456789/1925?view_type=browse` |
| child-safety | `https://www.indiacode.nic.in/handle/123456789/2079` |
| child-safety | `https://www.india.gov.in/spotlight/childline-1098` |
| senior-support | `https://www.indiacode.nic.in/handle/123456789/2033?locale=en` |
| farmer-rights | `https://www.indiacode.nic.in/handle/123456789/1909?locale=en` |
| msme-payment | `https://www.indiacode.nic.in/handle/123456789/2013?locale=en` |
| msme-payment | `https://samadhaan.msme.gov.in/MyMsme/MSEFC/FAQ.aspx` |
| Shared footer / Helplines resources | `https://nalsa.gov.in` |
| Shared footer / Helplines resources | `https://cybercrime.gov.in` |
| Shared footer / Helplines resources | `https://consumerhelpline.gov.in` |
| Shared footer / Helplines resources | `https://india.gov.in` |
| Helpline 112 | `https://112.gov.in` |
| Helpline 1930 | `https://cybercrime.gov.in` |
| Helpline 181 | `https://wcd.gov.in` |
| Helpline 1098 | `https://wcd.gov.in` |
| Helpline 15100 | `https://nalsa.gov.in` |
| Helpline 1915 | `https://consumerhelpline.gov.in` |
| Legal Help button | `https://nalsa.gov.in` |

## Previously existing links retained after testing

- https://consumerhelpline.gov.in/public/about
- https://nalsa.gov.in/legal-aid/
- https://plantauthority.gov.in/protection-plant-varieties-and-farmers-rights-act-2001
- https://ramp.msme.gov.in/ramp/RAMP-initiative/msme-samadhaan/msme-samadhaan
- https://www.antiragging.in/

## Checks after implementation

- Preservation comparison passed: all category data, topic titles, non-resource guide fields, and helpline text/numbers equal the pre-audit inventory.
- Knowledge Check source unchanged (confirmed by repository diff).
- **24 automated tests passed** across official resources, citizen categories, routing, and bookmarks.
- Browser verification passed for all **8 category cards and 26 topic journeys**, including topic refresh and working category back links.
- All **15 live topic pages** displayed exactly the audited link lists; each retained the existing three Knowledge Check questions.
- A National Consumer Helpline link was clicked in the guide and opened the actual official About page in a new tab.
- English and Kannada review notices, shared footer resources, all six helpline phone links, and the Legal Help resource button were checked.
- Mobile checks at the user's **513 × 544** viewport showed no horizontal overflow; resource-section screenshots were inspected.
- No browser page errors were recorded; preview diagnostics reported **build OK**.

The audit and replacements are complete. The seven review-only destinations above remain awaiting accessible official sites or a confirmed current document; they are deliberately not presented as working links. This update is saved in the project and has not been published to the public website.
