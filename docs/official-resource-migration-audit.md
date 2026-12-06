# NyayaDisha — India Code migration and site-wide link repair

Checked: **6 December 2026 (UTC)**. This report supersedes the earlier same-day resource audit.

## Results

- **40 distinct website resource destinations/candidates checked**, covering all **8 categories**, **15 topic guides**, and **26 category-to-topic journeys**, plus shared footer, Helplines and Legal Help resources.
- **19 resource destinations changed**: **17 previously clickable Act sources migrated** to newly discovered India Code records and **2 review entries restored** (Hindu Succession Act and India Code catalogue). These affect **23 source placements**: 21 previously clickable placements updated and two review placements restored.
- Final catalogue: **35 verified distinct destinations**, **5 flagged review-only destinations**.
- All 33 previously clickable official destinations passed fresh content checks; no other working sources were replaced. Their successful recheck evidence is retained in the evidence file.
- **18 new Act records** and the **Central Laws catalogue** independently opened and verified; these discovery checks are additional to the 40 existing-resource checks.

## Migration findings

No obsolete `indiacode.nic.in` URL remained clickable in the current application source before this repair: the earlier audit had replaced them with official alternatives or non-clickable review notices. Old addresses remain only in historical documentation/evidence, deliberately not as website links.

**The working official domain is `https://indiacode.gov.in/`, without `www`.** The requested www host failed SSL/TLS checks; the non-www portal loaded securely in Chromium and the rendered fetch service. No certificate bypass was used.

The new portal search supplies `/act/<UUID>/sections` records. Every UUID below was found through the live Central Laws search and matched to its Act title/year and visible section listing; no old `/handle/123456789/...` ID was reused.

The shared India Code resource goes to the actual **Central Laws collection**, not the homepage.

The Hindu Succession Act Section 6 was expanded and its **2005 amendment and daughter’s coparcenary provision** inspected. The Income Tax alternative was rejected because it redirected to its homepage. The Constitution’s existing official English 2026 PDF was retained because the new portal PDF viewer did not visibly load pages during the check.

## Changed destinations

| Resource | Previous destination | Verified destination |
|---|---|---|
| Consumer Protection Act, 2019 — India Code | `https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf` | https://indiacode.gov.in/act/1b6c1754-47b1-411e-9607-1712a9caf368/sections |
| Information Technology Act, 2000 — India Code | `https://www.meity.gov.in/static/uploads/2024/03/ITbill_2000.pdf` | https://indiacode.gov.in/act/d41fe391-b9c0-40b1-afdc-ad034c7ac62f/sections |
| Right to Education Act, 2009 — India Code | `https://ncpcr.gov.in/public/viewPdf/165648731362bbfd919b782_right-of-children-to-free-and-compulsory-education-act-2009.pdf` | https://indiacode.gov.in/act/f56d1ae7-9bbb-40cd-95ab-193eb5a5daaa/sections |
| Protection of Women from Domestic Violence Act, 2005 — India Code | `https://wcd.gov.in/documents/uploaded/1710219616.pdf` | https://indiacode.gov.in/act/4311e86f-7d98-40b6-8a80-2195278207cb/sections |
| Occupational Safety, Health and Working Conditions Code, 2020 — India Code | `https://www.labour.gov.in/static/uploads/2025/07/e0971b414d2951d58dd958ecec9c8c09.pdf` | https://indiacode.gov.in/act/68f0e43a-9120-4028-8e08-0f63f5a0e061/sections |
| Code on Social Security, 2020 — India Code | `https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf` | https://indiacode.gov.in/act/1105cbcb-a765-4321-9758-8b92289371ac/sections |
| Code on Wages, 2019 — India Code | `https://www.labour.gov.in/static/uploads/2025/06/c328da14bbb15fc4ad571dc33e7a4ab3.pdf` | https://indiacode.gov.in/act/77a51a9b-c4c0-455c-809c-13d2efb3c8e5/sections |
| Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code | `https://www.ncrb.mha.gov.in/uploads/SankalanPortal/DownloadPDF/BNSS2023.pdf` | https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3/sections |
| Motor Vehicles Act, 1988 — India Code | `https://sarathi.parivahan.gov.in/sarathicms/api/v1/get-resource/VnNmVWpLTGdwSGpib001NHNyMnMxRVRYbiszV281MFpzandIMno1WXFjaz0=` | https://indiacode.gov.in/act/2bbbcc40-38f1-4b15-ae94-646b85db4ee7/sections |
| Hindu Marriage Act, 1955 — India Code | `https://igrsup.gov.in/prernadoc/Adhiniyam/pdfMarriage/hinduMarriageAct.pdf` | https://indiacode.gov.in/act/33e4083a-e967-4091-b91f-915b4d3f95a8/sections |
| Legal Services Authorities Act, 1987 — India Code | `https://cdnbbsr.s3waas.gov.in/s32e45f93088c7db59767efef516b306aa/uploads/2025/04/202504081796627129.pdf` | https://indiacode.gov.in/act/a742f03e-3129-4b8d-8dda-af2a36190b18/sections |
| Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — India Code | `https://cdnbbsr.s3waas.gov.in/s39b6309f409265da22b33fecebd858e04/uploads/2025/09/20250926292846188.pdf` | https://indiacode.gov.in/act/2cc52f43-b784-447c-b84e-38cebfda552e/sections |
| Protection of Plant Varieties and Farmers’ Rights Act, 2001 — India Code | `https://plantauthority.gov.in/sites/default/files/ppvfract2001.pdf` | https://indiacode.gov.in/act/66408705-b196-477f-9229-dc633f393a23/sections |
| MSME Development Act, 2006 — India Code | `https://www.dcmsme.gov.in/msmed2006.pdf` | https://indiacode.gov.in/act/86ae7935-56dd-41ee-b005-64e41f8548e3/sections |
| Hindu Succession Act, 1956 — India Code (where applicable) | `https://www.indiacode.nic.in/handle/123456789/1713` | https://indiacode.gov.in/act/3371dabc-b1ab-4bb1-874d-0411dd1c44bd/sections |
| Child and Adolescent Labour (Prohibition and Regulation) Act, 1986 — India Code | `https://www.labour.gov.in/static/uploads/2025/06/2e8a5a3a8a785a9a96569af94290aee7.pdf` | https://indiacode.gov.in/act/1fe940f9-b6ed-4d97-871c-587007b16632/sections |
| POSH Act, 2013 — India Code | `https://wcd.gov.in/documents/uploaded/1710219823.pdf` | https://indiacode.gov.in/act/6497706b-d8a5-4486-a968-9975498de966/sections |
| Juvenile Justice (Care and Protection of Children) Act, 2015 — India Code | `https://cara.wcd.gov.in/pdf/jj%20act%202015.pdf` | https://indiacode.gov.in/act/bfa75673-9ac9-4ce8-b5cf-836472c94203/sections |
| India Code — official legislation catalogue | `https://www.indiacode.gov.in/` | https://indiacode.gov.in/collections/69a0c1fb-7b22-4481-b16a-1dc59b5d02e6 |

## All category coverage

| Category | Topic IDs audited |
|---|---|
| Common Citizens | constitutional, consumer, police, cyber |
| Women | women, family, property, legalaid |
| Children | child-safety, students, legalaid |
| Senior Citizens | senior-support, property, legalaid |
| Students | students, cyber, consumer |
| Workers | workplace, women, legalaid |
| Farmers | farmer-rights, consumer, property |
| Businesses & Companies | msme-payment, consumer, workplace |

The Traffic & Vehicle Issues guide was also audited even though it is not listed by a category card.

## Final resources for all fifteen topic guides

### Cybercrime & Online Fraud

Page: `/my-categories/cyber`

- Information Technology Act, 2000 — India Code — https://indiacode.gov.in/act/d41fe391-b9c0-40b1-afdc-ad034c7ac62f/sections
- National Cyber Crime Reporting Portal — **Review only; no clickable URL**.

### Consumer Rights

Page: `/my-categories/consumer`

- Consumer Protection Act, 2019 — India Code — https://indiacode.gov.in/act/1b6c1754-47b1-411e-9607-1712a9caf368/sections
- National Consumer Helpline — complaints and contact options — https://consumerhelpline.gov.in/public/about

### Women's Rights & Safety

Page: `/my-categories/women`

- POSH Act, 2013 — India Code — https://indiacode.gov.in/act/6497706b-d8a5-4486-a968-9975498de966/sections
- Protection of Women from Domestic Violence Act, 2005 — India Code — https://indiacode.gov.in/act/4311e86f-7d98-40b6-8a80-2195278207cb/sections
- Code on Social Security, 2020 — India Code — https://indiacode.gov.in/act/1105cbcb-a765-4321-9758-8b92289371ac/sections
- Women Helpline 181 — MWCD — https://wcd.gov.in/offerings/women--helpline--scheme
- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/

### Student Rights

Page: `/my-categories/students`

- Right to Education Act, 2009 — India Code — https://indiacode.gov.in/act/f56d1ae7-9bbb-40cd-95ab-193eb5a5daaa/sections
- Right to Education Rules, 2010 — NCPCR — https://ncpcr.gov.in/public/viewPdf/165648735562bbfdbb1b959_right-of-children-to-free-and-compulsory-education-rules-2010-english-and-hindi.pdf
- National Anti-Ragging complaint portal and helpline — https://www.antiragging.in/
- UGC Anti-Ragging Regulations, 2009 — official circular and regulations — https://antiragging.in/assets/pdf/annexure/Annexure-I.pdf
- National Cyber Crime Reporting Portal — **Review only; no clickable URL**.

### Workplace Rights

Page: `/my-categories/workplace`

- Code on Wages, 2019 — India Code — https://indiacode.gov.in/act/77a51a9b-c4c0-455c-809c-13d2efb3c8e5/sections
- Occupational Safety, Health and Working Conditions Code, 2020 — India Code — https://indiacode.gov.in/act/68f0e43a-9120-4028-8e08-0f63f5a0e061/sections
- Code on Social Security, 2020 — India Code — https://indiacode.gov.in/act/1105cbcb-a765-4321-9758-8b92289371ac/sections
- Labour-code compliance handbook for employers — Central Government sphere — https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf
- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/

### Property & Rental Issues

Page: `/my-categories/property`

- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/
- Karnataka Legal Services Authority — Acts and Rules — https://karnataka.nalsa.gov.in/acts-and-rules/
- Hindu Succession Act, 1956 — India Code (where applicable) — https://indiacode.gov.in/act/3371dabc-b1ab-4bb1-874d-0411dd1c44bd/sections
- Karnataka land records — local property and land services — **Review only; no clickable URL**.

### Police-Related Matters

Page: `/my-categories/police`

- Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code — https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3/sections
- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/
- Karnataka Police — FIR information and copy service — **Review only; no clickable URL**.

### Traffic & Vehicle Issues

Page: `/my-categories/traffic`

- Motor Vehicles Act, 1988 — India Code — https://indiacode.gov.in/act/2bbbcc40-38f1-4b15-ae94-646b85db4ee7/sections
- Emergency Response Support System — 112 website — **Review only; no clickable URL**.

### Family-Related Matters

Page: `/my-categories/family`

- Hindu Marriage Act, 1955 — India Code — https://indiacode.gov.in/act/33e4083a-e967-4091-b91f-915b4d3f95a8/sections
- Bharatiya Nagarik Suraksha Sanhita, 2023 — India Code — https://indiacode.gov.in/act/72592ac7-d084-4545-95d3-0c98dc49fac3/sections
- Protection of Women from Domestic Violence Act, 2005 — India Code — https://indiacode.gov.in/act/4311e86f-7d98-40b6-8a80-2195278207cb/sections
- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/

### Basic Citizen & Constitutional Rights

Page: `/my-categories/constitutional`

- Constitution of India (2026) — Legislative Department — https://www.legislative.gov.in/static/uploads/2025/07/95ef471035ee0b5e4e5b1cac3d3584c1.pdf

### Free Legal Aid

Page: `/my-categories/legalaid`

- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/
- Legal Services Authorities Act, 1987 — India Code — https://indiacode.gov.in/act/a742f03e-3129-4b8d-8dda-af2a36190b18/sections
- Karnataka Legal Services Authority — Acts and Rules — https://karnataka.nalsa.gov.in/acts-and-rules/

### Child Safety & Protection

Page: `/my-categories/child-safety`

- POCSO — NCPCR Acts, Rules and child-protection guidance — https://www.ncpcr.gov.in/public/pocso
- Juvenile Justice (Care and Protection of Children) Act, 2015 — India Code — https://indiacode.gov.in/act/bfa75673-9ac9-4ce8-b5cf-836472c94203/sections
- Child and Adolescent Labour (Prohibition and Regulation) Act, 1986 — India Code — https://indiacode.gov.in/act/1fe940f9-b6ed-4d97-871c-587007b16632/sections
- Mission Vatsalya — child protection and Child Helpline 1098 — https://wcd.gov.in/offerings/mission-vatsalya-scheme
- Right to Education Act, 2009 — India Code — https://indiacode.gov.in/act/f56d1ae7-9bbb-40cd-95ab-193eb5a5daaa/sections

### Senior Citizen Support

Page: `/my-categories/senior-support`

- Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — India Code — https://indiacode.gov.in/act/2cc52f43-b784-447c-b84e-38cebfda552e/sections
- NALSA Legal Services to Senior Citizens Scheme, 2016 — https://haryana.nalsa.gov.in/scheme/nalsa-legal-services-to-senior-citizens-scheme-2016-2/
- NALSA — free legal aid, eligibility and applications — https://nalsa.gov.in/legal-aid/

### Farmers’ Rights & Plant Varieties

Page: `/my-categories/farmer-rights`

- Protection of Plant Varieties and Farmers’ Rights Act, 2001 — India Code — https://indiacode.gov.in/act/66408705-b196-477f-9229-dc633f393a23/sections
- PPV&FR Authority — Act and official guidance — https://plantauthority.gov.in/protection-plant-varieties-and-farmers-rights-act-2001
- PM-KISAN — check beneficiary status — https://pmkisan.gov.in/beneficiarystatus_new.aspx
- Karnataka land records — local property and land services — **Review only; no clickable URL**.

### Small Business & Delayed Payments

Page: `/my-categories/msme-payment`

- MSME Development Act, 2006 — India Code — https://indiacode.gov.in/act/86ae7935-56dd-41ee-b005-64e41f8548e3/sections
- MSME Samadhaan — official delayed-payment guidance — https://ramp.msme.gov.in/ramp/RAMP-initiative/msme-samadhaan/msme-samadhaan
- MSME delayed-payment provisions and Facilitation Council guidance — https://ramp.msme.gov.in/ramp/sites/default/files/2026-05/msefc.pdf
- Labour-code compliance handbook for employers — Central Government sphere — https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf
- National Consumer Helpline — complaints and contact options — https://consumerhelpline.gov.in/public/about
- MSME Samadhaan — filing portal and FAQs — **Review only; no clickable URL**.

## Five unresolved resources

| Resource | Candidate | Live result |
|---|---|
| National Cyber Crime Reporting Portal | `https://cybercrime.gov.in` | Live access failed; reporting page could not be verified. |
| Emergency Response Support System — 112 website | `https://112.gov.in` | Live access failed; website could not be verified. |
| Karnataka land records — local property and land services | `https://landrecords.karnataka.gov.in/service3` | Verification service could not establish a connection; destination remains unconfirmed. |
| Karnataka Police — FIR information and copy service | `https://ksp.karnataka.gov.in/page/Crime/FIR+Cases/en` | Verification service could not establish a connection; destination remains unconfirmed. |
| MSME Samadhaan — filing portal and FAQs | `https://samadhaan.msme.gov.in/MyMsme/MSEFC/FAQ.aspx` | Server closed the live connection; filing page remains unconfirmed. |

These failures are access/verification failures from the audit environment, not proof that the service is permanently unavailable. Phone numbers remain unchanged. No guessed replacement is exposed.

## Preservation and checks

- Category records, topic content, all non-resource guide fields and helpline data compared equal before/after; only resource destinations and their authority labels changed.
- Quizzes, bookmark storage, navigation, design and route files are untouched.
- Browser checks passed for all eight categories and 26 topic journeys, including refresh/back navigation; all fifteen guide lists matched the new shared catalogue with no old-domain links or page errors.
- New destinations have independent successful status/content verification recorded in `docs/official-resource-evidence.json`.
- **26 automated tests passed** across resources, categories, navigation and bookmarks.
- A repaired Consumer Protection Act link was clicked from the live guide; its official Act opened in a new tab and Section 1 expanded successfully.
- English/Kannada labels and review notices verified; mobile at **513 × 544** had no horizontal overflow.
- Nine other existing pages and their shared footer links opened successfully; no browser page errors.
- Preview diagnostics reported **build OK** after the edits.

This repair updates the project preview; publishing is separate.
