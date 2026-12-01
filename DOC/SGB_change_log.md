# Change log: *Paper gold, hidden risks* (CPF-WP-2026-02)

All changes between the original paper and the current revision.

| | Original | Revised |
|---|---|---|
| Source file | `SGB.tex` (1,076 lines) | `sovereign-gold-bonds.tex` (1,088 lines) |
| PDF | `cpf-wp-2026-02.pdf` as published on the CPF website (28 pages) | `sovereign-gold-bonds.pdf` (29 pages) |
| Paper date | 01 September 2026 | 30 November 2026 |

**How locations are given**

- **p. X, l. Y**: page X of the PDF, line Y counted from the first line of text below the running header (title-page lines are counted from the top of page 1). Footnote lines are counted on the same page, continuing below the body text.
- **tex L**: line number in the `.tex` source.
- **¶ n**: the n-th paragraph of the section or subsection named.
- Line numbers inside tables refer to the table row as it falls on the page. Rows in Table B.1 (the timeline) span several lines, so those entries cite the row, not a line.

---

## 1. Summary

| Theme | What changed | Entries |
|---|---|---|
| A. Front matter | Paper date; author line, affiliations, email and acknowledgement (author edits) | 1–6 |
| B. Redeemed cohort extended from 21 to 24 tranches | 2018-19 Series I–III added (redeemed May, Oct, Nov 2026); every redeemed-cohort total recomputed | 7, 10–12, 14, 19–24, 46–52, 54, 56–58, 72 |
| C. Unredeemed cohort recomputed from RBI tranche data | 43 tranches, principal ₹65,150 cr, unit-weighted issue price ₹5,307, break-even ₹7,646; Tables 4 and 5 and all dependent text | 23–26, 29–32, 34–49, 51–61 |
| D. Error corrections | Wrong figure reference, 56% → 50% fall, Table 3 full-fiscal-impact column, break-even range, coupon wording, ETF timing, hard-coded table/section numbers, "nine year", "four-fold" | 9, 13, 18, 23, 27, 28, 33, 42, 50, 52, 58, 65, 66, 70 |
| E. First issuance moved to FY2016 and issue date set to 30 Nov 2015 | Table 7 FY2015/FY2016 rows, worked example, footnote 4, Sections 5.1, 6.3 and 7.3, timeline | 14, 17, 63, 64, 67, 70, 73 |
| F. New content | May 2026 duty hike (footnote 3, Sections 7.1 and 7.3, timeline); Gold Reserve Fund transfer history (Section 6.3); real-terms break-even (Section 3.1) | 8, 15, 68, 69, 71, 74 |
| G. Cross-references and formatting | "Table 2" and "Table 6" now referenced by number; stray space after the comma in Table 5 removed | 16, 47, 52, 55, 62 |
| H. Outside the PDF | `references.bib` (+6 entries), `metadata.txt`, file rename | Section 4 |

Entry numbers can appear under more than one theme, for example when one sentence changed both a cohort total and a cross-reference.

---

## 2. Detailed changes, in paper order

### Front matter (title page)

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 1 | Author line | p. 1, l. 6; tex 17 | p. 1, l. 6; tex 17 | Manish K. Singh's affiliation superscript changed from 2 to 1,2 | Author edit |
| 2 | Affiliation 1 | p. 1, l. 24; tex 20 | p. 1, l. 24; tex 20 | "Researcher, Indian Institute of Technology Roorkee" changed to "Department of Humanities and Social Sciences, Indian Institute of Technology Roorkee" | Author edit |
| 3 | Affiliation 2 | p. 1, l. 25; tex 22 | p. 1, l. 25; tex 22 | "Department of Humanities and Social Sciences, IIT Roorkee" changed to "Visiting Research Fellow, XKDR Forum" | Author edit |
| 4 | Paper date | p. 1, l. 1; tex 25 | p. 1, l. 1; tex 25 | 01 September 2026 changed to **30 November 2026** | Data now runs to 13 Nov 2026 |
| 5 | Author emails | p. 1, l. 26; tex 31 | p. 1, l. 26; tex 31 | abhishek\_k@hs.iitr.ac.in changed to abhishek.kashyap@cpfresearch.org | Author edit |
| 6 | Acknowledgement | p. 1, ll. 27–28; tex 37–39 | p. 1, ll. 27–28; tex 37 | "a seminar organized by the XKDR Forum, Mumbai" changed to "the Public Finance and State Capacity Conference" | Author edit |
| 7 | Abstract | p. 1, ll. 11–14; tex 48 | p. 1, ll. 11–14; tex 46 | "21 redeemed tranches" → **24**; "roughly 17 per cent" → **17.5**; "more than 10 percentage points" → **about 10.5**; "25.9 per cent on the highest" → **26.1** | Theme B |

Entries 1–3, 5 and 6 were made directly in the tex, not in our editing sessions. They are listed for completeness.

### Section 1: Introduction

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 8 | Footnote 3 (duty history) | p. 5, ll. 44–45; tex 115 | p. 5, ll. 44–45; tex 113 | **Sentence added:** "The cut was reversed on 13 May 2026, when the duty was raised again from 6 to 15 per cent (World Gold Council, 2026)." | Theme F, duty hike |
| 9 | ¶ 7 ("Nearly a decade later…") | p. 6, l. 17; tex 121 | p. 6, l. 18; tex 119 | "a roughly four-fold increase" → "an increase of **more than four-fold**" (₹2,684 to ₹12,500 is 4.7×) | Theme D |
| 10 | ¶ 10 (method) | p. 6, l. 41; tex 127 | p. 6, l. 42; tex 125 | "all 21 SGB tranches" → "all **24** SGB tranches" | Theme B |
| 11 | ¶ 11 (contributions) | p. 6, l. 47 – p. 7, l. 1; tex 129 | p. 6, l. 48 – p. 7, l. 2; tex 127 | 21 → **24** tranches; ₹5,372 cr → **₹6,009 cr**; "roughly 80 per cent" → **84**; ₹6,693 cr → **₹7,124 cr** | Theme B |
| 12 | Roadmap paragraph | p. 7, l. 16; tex 135 | p. 7, l. 17; tex 133 | "all 21 redeemed tranches" → "all **24**" | Theme B |

### Section 2.1: Instrument design

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 13 | Table 1, notes | p. 8, l. 43; tex 181 | p. 8, l. 43; tex 179 | Hard-coded "See Section 7" → `\ref` (still prints "Section 7") | Theme D |

### Section 3: Estimating the fiscal cost

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 14 | Footnote 4 (G-sec yields) | p. 10, l. 41; tex 218 | p. 10, l. 40; tex 216 | "issuance period (November 2015 to January 2018)" → "issuance period **of the redeemed tranches** (November 2015 to **November 2018**)" | Themes B, E |
| 15 | §3.1, **new paragraph** "The break-even in real terms" | inserted after p. 10, l. 17; tex 238 | p. 10, ll. 20–37; tex 237–242 | **New paragraph** (paper's own parameters): at 4% CPI target the 4.67% break-even means a real gold return of 1.0467/1.04 − 1 ≈ **0.6%**; cash break-even ≈ **1.2%**; real G-sec yield 1.07/1.04 − 1 ≈ **2.9%**; neutral rupee gold drift (1.02 × 1.02) − 1 ≈ **4.0%** = 86% of break-even; at 6% inflation the break-even is exceeded by inflation alone; ₹2,684 (Nov 2015) → ₹3,196 (June 2019) ≈ **5.1%** a year; 24 redeemed tranches realised 10.5–21.6% | Theme F, real terms |
| 16 | §3.1, paragraph after Table 2 | p. 10, l. 31; tex 265 | p. 10, l. 38; tex 269 | "The table reveals…" → "**Table 2** reveals…" (`\ref{tab:scenarios}`) | Theme G (the new paragraph now separates the sentence from the table) |
| 17 | §3.2, worked example, "Parameters" | p. 11, l. 1; tex 271 | p. 11, l. 20; tex 275 | "The 2015-I tranche was issued on November 5, 2015 at" → "The 2015-I tranche, **the first SGB issuance**, was issued on **November 30, 2015 (FY2016)** at" | Theme E |
| 18 | Table 3, "Full fiscal impact" column | p. 12, ll. 16, 18, 20, 22; tex 320–323 | p. 12, ll. 16, 18, 20, 22; tex 324–327 | 2016-17 Ser. III 16.1 → **16.0**; 2016-17 Ser. IV 18.1 → **17.9**; 2017-18 Ser. I 19.6 → **19.4**; 2017-18 Ser. II 21.0 → **20.9** | Theme D: these four had used the 2.75% coupon; they carry 2.50% (their excess-cost column was already right) |
| 19 | Table 3, **three new rows** | after p. 12, l. 26; after tex 335 | p. 12, ll. 27–29; tex 340–342 | Added: 2018-19 Ser. I (3,114 / 14,901 / 21.6 / 26.1 / 202.5 / 308.9), Ser. II (3,146 / 14,425 / 21.0 / 25.3 / 98.2 / 144.1), Ser. III (3,183 / 14,024 / 20.4 / 24.7 / 130.3 / 184.1) | Theme B |
| 20 | Table 3, Total row | p. 12, l. 37; tex 339–340 | p. 12, l. 42; tex 346–347 | Amount raised 6,693.2 → **7,124.2**; net excess 5,371.9 → **6,009.1** | Theme B |
| 21 | §3.3, ¶ 1 | p. 11, ll. 23–28; tex 346 | p. 12, ll. 47–52; tex 353 | 21 → **24** tranches; ₹6,693 → **₹7,124** cr; ₹5,372 → **₹6,009** cr; "roughly 80 per cent" → **84**; "₹80 more" → **₹84**; excess "10.1 percentage points" → **10.5** | Theme B |
| 22 | §3.3, bullet list | p. 11, ll. 30–38; tex 350–352 | p. 12, l. 54 – p. 13, l. 1; tex 357–359 | ₹5,372 → **₹6,009** cr; "The 21 redeemed tranches" → **24**; CAGR range top "21.4 per cent (2017-18 Series XIII)" → "**21.6 per cent (2018-19 Series I)**" | Theme B |
| 23 | §3.3, last ¶ | p. 12, ll. 45–47; tex 363 | p. 13, ll. 9–12; tex 370 | 21 → **24** tranches; ₹6,693 → **₹7,124** cr; "roughly 9 per cent" → **10**; "The remaining cohort, issued predominantly between FY2021 and FY2024, accounts for approximately ₹62,000 crore and will begin maturing from FY2029" → "The remaining cohort **of 43 tranches**, issued between **January 2019 (FY2019)** and FY2024, accounts for approximately **₹65,150 crore**, of which roughly ₹62,000 crore was raised in FY2021–24 alone, and will begin maturing from **FY2027**, with the bulk of redemptions falling in FY2029–32" | Themes B, C, D |

### Section 4: Prospective fiscal liability

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 24 | Opening ¶ | p. 12, l. 54; tex 372 | p. 13, l. 19; tex 379 | ₹65,358 → **₹65,150** cr; "issued between FY2019" → "issued between **January 2019 (FY2019)**" | Themes B, C |
| 25 | Assumption 1 (principal at risk) | p. 13, ll. 3–8; tex 381 | p. 13, ll. 27–31; tex 388 | ₹65,358 → **₹65,150** cr. Explanation rewritten: now "the principal raised by the 43 tranches issued from SGB 2018–19 Series IV onward, computed tranche by tranche from RBI data as issue price × units subscribed … total issuance of ₹72,274 crore across 67 tranches less the ₹7,124 crore raised by the 24 redeemed tranches". The original's "based on the outstanding units" reasoning is removed. | Theme C (₹65,358 could not be reproduced from RBI data) |
| 26 | Assumption 2 (issue price) | p. 13, ll. 9–12; tex 383–388 | p. 13, ll. 32–37; tex 390–397 | ₹5,286 → **₹5,307**; "FY2021–24" → **FY2019–24**; lower bound "₹3,114 (SGB 2018–19 Series I)" → "**₹3,119 (SGB 2018–19 Series IV)**"; "We use a simple mid-range approximation of ₹5,286 … as the weighted-average" → "**Weighting each tranche's issue price by the units (grams) subscribed**, the average issue price … is ₹5,307 … well above the simple average of tranche issue prices (approximately **₹4,662**)" | Theme C |
| 27 | Assumption 3 (coupon) | p. 13, l. 13; tex 391 | p. 13, ll. 38–39; tex 400 | "All tranches issued from December 2015 onward" → "from **2016–17 Series III (November 2016)** onward" | Theme D (the 2.75% coupon applied to the first five tranches, up to Sept 2016) |
| 28 | Assumption 4 (tax) | p. 13, l. 18; tex 399 | p. 13, l. 43; tex 408 | Hard-coded "(Table 6)" → `\ref{tab:tax_changes}`, now prints "(**Table 8**)", the correct table | Theme D |
| 29 | Break-even paragraph | p. 13, l. 27; tex 414 | p. 14, l. 8; tex 423 | P₀ = 5,286 → **5,307** | Theme C |
| 30 | Equation (7) | p. 13, l. 28; tex 419 | p. 14, l. 9; tex 428 | 5,286 × (1.0467)⁸ ≈ ₹7,616 → **5,307 × (1.0467)⁸ ≈ ₹7,646** | Theme C |
| 31 | ¶ after Eq. (7) | p. 13, l. 30; tex 425 | p. 14, l. 11; tex 434 | Break-even ₹7,616 → **₹7,646** | Theme C |
| 32 | Footnote 5 | p. 13, l. 44; tex 427 | p. 14, l. 45; tex 436 | ₹5,286/gram → **₹5,307/gram** | Theme C |
| 33 | ¶ "For the government's position to break even…" | p. 13, l. 33; tex 431 | p. 14, l. 14; tex 440 | "decline by approximately **56** per cent" → "**50** per cent" (₹15,386 → ₹7,646 is a 50.3% fall) | Theme D |
| 34 | Table 4, caption | p. 14, ll. 1–2; tex 448 | p. 14, ll. 22–23; tex 457 | "(₹65,358 crore notional; weighted-average issue price ₹5,286/gram" → "(**₹65,150** crore …; … **₹5,307**/gram" | Theme C |
| 35 | Table 4, row 1 (break-even) | p. 14, l. 6; tex 461 | p. 14, l. 27; tex 470 | ₹7,616/gram → **₹7,646/gram** | Theme C |
| 36 | Table 4, row ₹8,000 | p. 14, l. 7; tex 469–473 | p. 14, l. 28; tex 478–482 | 5.32% / 7.73% / 0.73% / 3,815 / 6% → **5.26% / 7.67% / 0.67% / 3,503 / 5%** | Theme C |
| 37 | Table 4, row ₹10,000 | p. 14, l. 8; tex 476–480 | p. 14, l. 29; tex 485–489 | 8.29 / 11.08 / 4.08 / 21,337 / 33% → **8.24 / 11.02 / 4.02 / 20,961 / 32%** | Theme C |
| 38 | Table 4, row ₹13,000 | p. 14, l. 9; tex 483–486 | p. 14, l. 30; tex 492–495 | 11.90 / 15.14 / 8.14 / 42,575 → **11.85 / 15.08 / 8.08 / 42,121** (65% unchanged) | Theme C |
| 39 | Table 4, row ₹15,386 (current) | p. 14, l. 10; tex 490–494 | p. 14, l. 31; tex 499–503 | 14.29 / 17.82 / 10.82 / 56,587 / 87% → **14.23 / 17.76 / 10.76 / 56,081 / 86%** | Theme C |
| 40 | Table 4, row ₹16,000 | p. 14, l. 11; tex 497–501 | p. 14, l. 32; tex 506–510 | 14.85 / 18.45 / 11.45 / 59,883 / 92% → **14.79 / 18.39 / 11.39 / 59,366 / 91%** | Theme C |
| 41 | Table 4, row ₹20,000 | p. 14, l. 12; tex 504–508 | p. 14, l. 33; tex 513–517 | 18.10 / 22.11 / 15.11 / 78,991 / 121% → **18.04 / 22.04 / 15.04 / 78,404 / 120%** | Theme C |
| 42 | Table 4, notes | p. 14, ll. 14–15; tex 511 | p. 14, ll. 35–36; tex 520 | "× ₹65,000 crore × 8 years" → "× **₹65,150** crore"; break-even ₹7,616 → **₹7,646**/gram | Themes C, D (the original note's ₹65,000 did not match the table's own basis) |
| 43 | "Two observations", ¶ 1 | p. 13, l. 42 – p. 14, l. 18; tex 516 | p. 14, l. 40; tex 525 | ₹56,587 → **₹56,081** cr; "about 87 per cent" → **86** | Theme C |
| 44 | Same ¶ | p. 14, l. 19; tex 518 | p. 14, l. 42; tex 527 | Break-even ₹7,616 → **₹7,646** | Theme C |
| 45 | "Two observations", ¶ 2 | p. 14, l. 23; tex 524 | p. 15, l. 3; tex 533 | ₹78,991 → **₹78,404** cr; "121 per cent" → **120** | Theme C |
| 46 | Table 5, column headings | p. 14, l. 31; tex 545–546 | p. 15, l. 11; tex 554–555 | "Redeemed cohort (21 tranches)" → **(24 tranches)**; "Unredeemed cohort (46 tranches, est.)" → **(43 tranches, est.)** | Themes B, C |
| 47 | Table 5, Principal raised | p. 14, l. 33; tex 549–550 | p. 15, l. 13; tex 558–559 | 6,693 → **7,124**; ≈ 65, 358 → **≈ 65,150** (stray space after the comma removed) | Themes B, C, G |
| 48 | Table 5, Share of total issuance | p. 14, l. 34; tex 553–554 | p. 15, l. 14; tex 562–563 | ≈ 9% → **≈ 10%**; ≈ 91% → **≈ 90%** | Themes B, C |
| 49 | Table 5, Approx. issue price range | p. 14, l. 35; tex 557–558 | p. 15, l. 15; tex 566–567 | 2,600–3,150 → **2,600–3,183**; 3,114–6,263 → **3,119–6,263** | Themes B, C |
| 50 | Table 5, Maturity window | p. 14, l. 36; tex 561 | p. 15, l. 16; tex 570 | Redeemed FY2023–26 → **FY2024–27** (the first redemption, Nov 2023, falls in FY2024) | Themes B, D |
| 51 | Table 5, Observed/projected g | p. 14, l. 37; tex 565–566 | p. 15, l. 17; tex 574–575 | 10.5–21.4% → **10.5–21.6%**; 5.3–18.1% → **5.3–18.0%** | Themes B, C |
| 52 | Table 5, Break-even gold price | p. 14, l. 38; tex 569–570 | p. 15, l. 18; tex 578–579 | 3,630–4,380 → **3,700–4,590** (recomputed tranche by tranche with the correct coupon); ≈ 7, 616 → **≈ 7,646** (spacing fixed) | Themes B, C, D, G |
| 53 | Table 5, Current price vs break-even | p. 14, l. 39; tex 574 | p. 15, l. 19; tex 583 | ≈ +102% → **≈ +101%** above break-even | Theme C |
| 54 | Table 5, Net excess cost | p. 14, l. 40; tex 577–578 | p. 15, l. 20; tex 586–587 | 5,372 → **6,009**; 3,815–78,991 → **3,503–78,404** (scenarios) | Themes B, C |
| 55 | Table 5, Net excess at current price | p. 14, l. 41; tex 582 | p. 15, l. 21; tex 591 | ≈ 56, 587 → **≈ 56,081** (spacing fixed) | Themes C, G |
| 56 | Table 5, Net excess as % of principal | p. 14, l. 42; tex 585–586 | p. 15, l. 22; tex 594–595 | 80.3% → **84.3%**; 6–121% → **5–120%** | Themes B, C |
| 57 | Table 5, notes | p. 14, ll. 46–49; tex 589 | p. 15, ll. 26–29; tex 598 | "across the 21 tranches" → **24**; ₹5,286/gram → **₹5,307**; "The 46 unredeemed tranches … less 21 redeemed" → "**43** … less **24**" | Themes B, C |
| 58 | "The contrast is stark" ¶ | p. 15, ll. 14–16; tex 594–595 | p. 15, ll. 32–34; tex 603–604 | Issue-price range ₹2,600–3,150 → **₹2,600–3,183**; break-even ₹3,630–4,380 → **₹3,700–4,590** | Themes B, D |
| 59 | Next ¶ | p. 15, ll. 17–19; tex 598–601 | p. 15, ll. 35–37; tex 607–610 | "roughly 91 per cent" → **90**; ₹65,358 → **₹65,150** cr; ₹3,114–6,263 → **₹3,119–6,263**; weighted average ₹5,286 → **₹5,307** | Theme C |
| 60 | Same ¶ | p. 15, l. 20; tex 603 | p. 15, l. 38; tex 612 | Break-even ₹7,616 → **₹7,646** | Theme C |
| 61 | Same ¶ | p. 15, l. 23; tex 607 | p. 15, l. 41; tex 616 | ₹56,587 → **₹56,081** cr | Theme C |

### Section 5.1: Evidence of displacement

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 62 | ¶ after Table 6 | p. 16, l. 1; tex 702 | p. 16, l. 28; tex 711 | "SGB returns exceeded…" → "**As Table 6 shows**, SGB returns exceeded…" (`\ref{tab:returns}`) | Theme G (Table 6 was never referenced by number) |
| 63 | Table 7, rows FY2015–FY2016 | p. 16, ll. 10–11; tex 720–721 | p. 17, ll. 6–7; tex 729–730 | FY2015 SGB raised 245 → **—**; FY2016 1,073 → **1,318** (2015-I, Nov 2015, falls in FY2016) | Theme E |
| 64 | "First" pattern ¶ | p. 16, l. 31; tex 738 | p. 16, l. 40; tex 747 | "from ₹245 crore in FY2015" → "from **₹1,318 crore in FY2016**" | Theme E |
| 65 | "Third" pattern ¶ | p. 16, ll. 41–43; tex 742 | p. 17, ll. 23–25; tex 751 | "recovered sharply from FY2020 onward—precisely when gold prices began their sustained rally and, notably, after the government stopped issuing new SGB tranches in FY2024" → "**began to recover** from FY2020 onward—when gold prices began their sustained rally—**and accelerated sharply after** the government stopped issuing new SGB tranches in **February 2024 (FY2024), nearly doubling to ₹52,714 crore by the end of FY2025**" | Theme D (the original dates were contradictory) |

### Section 6: Macroeconomic fragility

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 66 | §6.2, ¶ after Figure 2 | p. 18, l. 25; tex 793 | p. 19, l. 11; tex 802 | "The original loop (Figure 2)" → "(**Figure 1**)" | Theme D (wrong figure reference) |
| 67 | §6.3, ¶ 1 | p. 18, l. 32; tex 797 | p. 19, l. 18; tex 806 | "Between FY2015 and FY2024" → "Between **FY2016** and FY2024" | Theme E |
| 68 | §6.3, ¶ 2 (Gold Reserve Fund) | p. 19, ll. 5–8; tex 799 | p. 19, ll. 29–37; tex 808 | **Rewritten and expanded.** Was: transfers of ₹3,553 cr (FY2023-24) and ₹28,606 cr (FY2024-25), budgeted ₹697 cr for FY2025-26. Now: the 2015 design (the fund was to be fed by interest saved versus G-secs, with a cross-reference to Section 1), the full series ₹68 cr (FY2016-17), ₹325 cr (FY2018-19), ₹1,825 cr (FY2021-22), ₹2,425 cr (FY2022-23), ₹3,553 cr (FY2023-24), ₹28,606 cr (FY2024-25 RE), ₹697 cr budgeted (FY2025-26), cited to five Notes on Demands for Grants, and the conclusion "**Money was set aside in earnest only after the scheme had closed, not as the liability accrued.**" ThePrint footnote kept as "See also…" (footnote 10) | Theme F, Gold Reserve Fund |

### Section 7: Policy adjustments

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 69 | §7.1, ¶ 2 ("The first signal…") | p. 20, l. 10; tex 825 | p. 20, l. 42; tex 834 | **Sentence added** at the end: "(The duty cut was itself reversed in May 2026; see Section 7.)" | Theme F, duty hike |
| 70 | §7.3, ¶ 3 (second instrument) | p. 22, l. 1; tex 884 | p. 22, l. 30; tex 893 | "over nine year." → "over nine **years (FY2016–FY2024)**." | Themes D, E |
| 71 | §7.3, ¶ 4 (duty cut) | p. 22, l. 7; tex 886 | p. 22, ll. 36–39; tex 895 | **Sentences added** after "…the tariff approach had run its course.": "The concession did not last. On 13 May 2026 the duty was raised again from 6 to 15 per cent, restoring the level that had prevailed before the 2024 cut (World Gold Council, 2026). The reversal suggests that the instinct to treat the symptom at the border persists, even after a decade in which high duties failed to curb imports." | Theme F, duty hike |

### Section 8: Conclusion

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 72 | ¶ 2 | p. 22, ll. 36–38; tex 898 | p. 23, ll. 26–28; tex 907 | "across the 21 tranches" → **24**; ₹5,372 cr → **₹6,009 cr**; "roughly 80 per cent of the ₹6,693 crore raised" → "**84** per cent of the **₹7,124** crore raised" | Theme B |

### Appendix B: Timeline (Table B.1)

| # | Where | Original | Revised | Change | Why |
|---|---|---|---|---|---|
| 73 | Row "Nov 2015, SGB Scheme launched" | p. 27, first row; tex 1036 | p. 28, first row; tex 1045 | "First tranche (2015-I) issued at ₹2,684/gram" → "**Scheme launched on 5 November 2015; first tranche (2015-I) issued on 30 November 2015 (FY2016)** at ₹2,684/gram" | Theme E |
| 74 | **New last row** | after p. 27, row "Mar 2026"; after tex 1065 | p. 28, last row; tex 1074–1078 | **Row added:** "May 2026: Gold import duty raised: 6% → 15%. On 13 May 2026 the customs duty on gold was raised back to 15 per cent, reversing the July 2024 cut and restoring the level that had prevailed through the high-duty decade (World Gold Council, 2026)." | Theme F, duty hike |

### Reference list

| # | Where | Revised | Change |
|---|---|---|---|
| R1 | References | p. 25, ll. 26–40 | **Five entries added:** Ministry of Finance, *Notes on Demands for Grants* 2018–19 (Demand 29), 2020–21 (Demand 27), 2023–24, 2024–25 and 2025–26 (Demand 30) |
| R2 | References | p. 26, ll. 39–41 | **Entry added:** World Gold Council, *India gold market update: Import tightening*, Goldhub, May 2026 |

---

## 3. Where things moved (page shifts)

The revision is one page longer (28 → 29 pages). The real-terms paragraph and the three new Table 3 rows push later material down.

| Item | Original page | Revised page |
|---|---|---|
| Table 2 (gold-return scenarios) | 10 | 11 |
| §3.2 Worked example | 10 | 11 |
| §3.3 Tranche-level results | 11 | 12 |
| §4 Prospective liability | 12 | 13 |
| Table 5 (cohort comparison) | 14 | 15 |
| §5.1 Evidence of displacement / Table 6 | 15 | 16 |
| Table 7 (SGB, ETF, imports) | 16 | 17 |
| §6 Macroeconomic fragility | 17 | 18 |
| Figure 2 (fiscal loop) / §6.3 Rollover dependence | 18 | 19 |
| §6.4 Comparison with other sovereigns | 19 | 20 |
| §7.2 / Table 8 (tax changes) | 20 | 21 |
| §7.3 Implications for instrument design | 21 | 22 |
| §8 Conclusion | 22 | 23 |
| Appendix A / Table A.1 | 26 | 27 |
| Appendix B / Table B.1 | 27 | 28 |

Unchanged in position: title page, contents, lists of tables and figures, Section 1 with Figure 1 (p. 5), Section 2 with Table 1 (p. 8), Table 3 (p. 12), Table 4 (p. 14).

Table and figure numbers have not changed. No table, figure or equation was added or removed; only rows were added to Tables 3 and B.1.

---

## 4. Changes outside the PDF

| File | Change |
|---|---|
| `SGB.tex` → `sovereign-gold-bonds.tex` | File renamed (author action). |
| `references.bib` | Six entries appended at the end, under "Added: May 2026 duty increase and Gold Reserve Fund transfers": `WGC2026_import_tightening`, `NDG2018_19`, `NDG2020_21`, `NDG2023_24`, `NDG2024_25`, `NDG2025_26`. No existing entry was changed. |
| `metadata.txt` (website record) | `publishedAt` changed from "2026-09-01" to "2026-11-30". Abstract brought into line with the paper: "21 redeemed tranches" → 24, "roughly 17 per cent" → 17.5, "more than 10 percentage points" → "about 10.5", "25.9 per cent" → 26.1. |
| `SLIDES/slide.tex`, `COMMENTS/appendix_C.tex` | **Not changed.** They still use the original 21-tranche figures (e.g. ₹5,372 cr, ₹65,358 cr). |

---

## 5. Data basis for the revised figures

- **Tranche data:** RBI, *Data on Sovereign Gold Bonds (Tranche wise) issued till November 13, 2026*, from `SGB_TOOL/SOVERIGNGOLDBONDS.xlsx`. All 67 tranches' issue prices, units and redemption prices were checked against the paper; the 21 original redeemed tranches matched exactly.
- **Redeemed cohort (24 tranches):** ₹7,124.2 cr raised; net excess ₹6,009.1 cr (84.3%); principal-weighted full fiscal impact 17.5% a year; range 13.7–26.1%.
- **Unredeemed cohort (43 tranches, from 2018-19 Series IV):** ₹65,150 cr; unit-weighted issue price ₹5,307/g (simple average ₹4,662); break-even ₹7,646/g; implied excess at ₹15,386/g ₹56,081 cr (86%).
- **Unchanged parameters:** R = 7%, t_inc = 30%, t_cg = 12.5%, coupon 2.75% for the first five tranches and 2.50% thereafter; March 2026 IBJA reference price ₹15,386/g.
- **Not checked against primary documents:** the 13 May 2026 duty increase and the Gold Reserve Fund transfer amounts come from the conference comments and the sources they cite.
