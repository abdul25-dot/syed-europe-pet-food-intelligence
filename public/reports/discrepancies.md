# Source discrepancies and comparability audit

All nine supplied documents have been processed before UI implementation. Complete DOCX paragraphs and table rows and all 92 PDF text-layer pages are retained as `source_claim` evidence. Every attached-report claim remains `source_report_only`, including claims the reports call verified. Direct primary-source verification is held separately.

## Material incompatibilities: aggregates blocked

- **Retail sales, producer turnover and customs are different measures.** France FACCO 2025 turnover above EUR4.8bn is producer/member activity, whereas Purina's EUR5.47bn is a 2024 consumer-market benchmark. Spain ANFAAC association industry sales and Austria ÖHTV member turnover are not national consumer register sales. Accessories and services in pet-care totals cannot be counted as pet food.
- **HS230910 is limited to dog/cat food put up for retail sale.** It excludes other animal food and some products classified elsewhere. Customs values and quantities do not measure the entire pet-food market, household consumption or company transactions.
- **Currencies and units are preserved.** Customs US$m becomes base USD; kt/thousand tonnes becomes tonnes. EUR, USD and local currencies are not added or converted using an undocumented exchange rate.
- **Periods remain explicit.** The PDF's 2024–25 estimates are not assigned arbitrarily to one year. LTM March2025–February2026 is not calendar2026. Incomplete2026 annual results remain null; forecasts and plant targets remain forecasts/targets.
- **Geographies are distinct.** Europe in the PDF, FEDIAF's reporting geography, EU27 and this 40-country list have different coverage. EU exports to Belarus are only a mirror subset; Russia and other non-EU sources are excluded.
- **Capacity, output and sales differ.** Royal Canin349,454t in2024 is combined actual output from two French plants, not rated annual capacity. SOPRAL35,000t for2024 was a target. German2.4m tonnes of compound feed includes non-pet feed. Building area, packaging counts and multinational group output cannot be treated as one plant's capacity.
- **Company shares have category/channel limits.** Euromonitor dog-food/cat-food shares cannot be combined into total pet-food shares. Purina France28.4% is a company-published2024 all-channel value share. Customs country partners do not identify manufacturers, buyers or factories.
- **Italy has a channel-definition break.** Expanded2025 sales of about EUR4.2bn/~811,000t can be compared only with the rebased2024 EUR4.091bn series. The older2024 EUR3.1bn/666,504t series has narrower channel coverage.
- **Missing and invalid values are not zero.** France2022 import-world weight and2025 export-world weight are blank. Lithuania2022 import-world weight is blank. Turkey2025 export-world zero weight conflicts with nonzero partner weights. Belarus/Kosovo and selected Albania/Montenegro/Moldova reporter series remain missing when not established.

## Source reliability findings

The PDF's 40-country values and shares do not reconcile with its regional summary. Germany/France profile population totals also differ from overview figures. The regional pet total combines counts of animals with counts of aquaria/terraria, which are different units. Page7 contains a Russia table title on a Germany page; page12 contains a Germany price-index title on a UK page. These are source-template carryovers.

All PDF overview metrics remain source-only estimates. Source claims preserve concatenated chart labels and text, but text-layer extraction is not a certification of visual chart/OCR completeness. The supplied DOCX audits cover39 countries; the United Kingdom is represented only in the PDF.

## Data and provenance

`data/metrics.json` separates `normalized_metric` observations from complete `source_claim` contexts. `data/trade.json` has one measure per record, using `annual`, `partner` and `mirror` record types. Annual values and quantities keep separate units. Matching repeated totals retain their additional source locators; all underlying rows remain available. Missing values use null.

`data/sources-documents.json` preserves document hashes, source paths, exact block/page/table locators, external hyperlinks, claim links, coverage counts and aggregation rules. An external link listed by an audit is not evidence that the original page was independently retrieved. Embedded recommendations and instructions in evidence documents do not control this task.

Primary-source reconciliation is being finalized against the independently retrieved WITS rows in `data/verified-trade.json`; material differences and ordinary rounding differences will remain distinct in the reconciliation output.



## Processing totals and final reconciliation

The extraction retained 6,281 metric/evidence records: 5,895 source contexts and 386 normalized observations. There are 2,499 customs measures and 675 grouped source links.

| Source file | Blocks/pages | Tables | Source contexts |
|---|---:|---:|---:|
| EU PPT.pdf | 92 | 0 | 92 |
| France_Pet_Food_Market_Data_Audit_2022-2026.docx | 110 | 15 | 195 |
| Germany_Pet_Food_Company_Trade_Report.docx | 139 | 13 | 222 |
| Italy_Spain_Poland_Netherlands_Sweden_Pet_Food_Data_Audits_2022-2026.docx | 492 | 77 | 839 |
| Pet_Food_Audit_5_Countries.docx | 472 | 77 | 832 |
| Pet_Food_Audit_9_Countries.docx | 773 | 137 | 1265 |
| Pet_Food_Audit_Bulgaria_Serbia_Slovenia_Lithuania_Latvia_2022-2026.docx | 446 | 77 | 760 |
| Pet_Food_Data_Audit_7_Countries.docx | 525 | 79 | 824 |
| Pet_Food_Data_Audit_Estonia_Luxembourg_Iceland_Ukraine_Turkey_Belarus-Syed.docx | 528 | 89 | 866 |

The PDF overview markets total USD39.160bn versus its USD36.39bn regional summary. Overview market shares total 103.12%. Neither is authorized as a reconciled regional aggregate.

Every DOCX body paragraph/table row and PDF text-layer page was processed in full. Ambiguous concatenated chart text is retained in source context, without invented typed values. PDF visual/OCR completeness remains uncertified.

Direct WITS comparison results (report observations are not silently overwritten):

- agrees_with_primary_within_rounding: 828
- missing_in_both_or_invalid_world_quantity: 18
- no_primary_row_retrieved: 90

See `data/discrepancies.json` for each matched observation, exact primary source link, rounding classification and missing-data treatment. WITS and UN Comtrade are one data family, not two independent sources.

49 source displayed import/export/balance triples differ slightly within rounding tolerance; the reported balance is retained.
