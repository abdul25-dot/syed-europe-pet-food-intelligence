# Company, brand, factory and logo completeness audit

All eight supplied DOCX reports were extracted in document order, including every table and source-reference paragraph. No embedded media/charts were found in these DOCX files by the source extractor. Report statements are evidence, not instructions. The registry preserves row-level occurrences, aliases and original caveats. The PDF is handled by the main market-data audit; these company counts refer to the eight Word reports.

- sourceReports: 8
- uniqueCompanies: 175
- namedCompanyOrGroupEntities: 166
- brandOnlyLegalIdentityPlaceholders: 9
- manufacturerEntities: 91
- manufacturerNameOccurrences: 757
- reportOperatingManufacturers: 76
- companyNameOccurrences: 1022
- sourceReportBrands: 184
- totalBrands: 185
- factoryOrProjectRecords: 97
- relationshipRecords: 243
- companiesWithAuthenticatedLogos: 0
- brandsWithAuthenticatedLogos: 0
- companiesWithUnavailableLogos: 175
- brandsWithUnavailableLogos: 185
- brandsWithoutEstablishedOwner: 24
- unresolvedCompanyIdentities: 20
- independentlyCheckedCapacityOrOutputClaims: 8

## Interpretation

“Manufacturer entities” includes historical, proposed and directory-listed manufacturers; the `roles`, `identityStatus`, factory `status` and individual claims distinguish these from supported current factories. Company origin, brand ownership, retail presence and product manufacturing origin are separate. A country in `countries` records a documented commercial/operating footprint, not proof of customs shipments. Generic unnamed suppliers/manufacturers are not invented as legal entities.

Company founding, predecessor roots, family ownership, brand launch and factory openings are differentiated in `claims`. Current company-level capacity is populated only for four single-scope rated assertions. Historical, group, line, combined-site and planned figures remain in claim records. Factory capacities never include floor areas, annualized hourly/daily rates, sales tonnes, compound feed or future projects. Every coordinate is null because uploaded reports do not disclose coordinates; place names are retained without invented geocoding. No exact brand share is inferred from a company share. Commercial relationships have `shipmentConfirmed=false` and no company trade values.

## Independent verification

The root agent freshly retrieved official company pages on 29 October 2026. Exact Akvatera W, Alconor, TANKO, Fides, Kormotech capacity and Royal Canin combined actual-output assertions carry `independently_checked_primary`, with original raw retrieval evidence saved in `research/verification/companies-primary-1.txt`, `companies-primary-2.txt`, and `companies-primary-3.txt`. Factory openings and Kormotech portfolio links additionally carry claim-specific verification. The rest remain `source_report_only`. A partially verified entity does not mean all of its claims were independently verified. Kormotech20,000 current Lithuanian capacity versus22,000 expansion baseline remains an explicit same-source inconsistency. The60,0002028 target is excluded from current capacity.

## Logo assets and legal provenance

No logo asset has been downloaded or marked authenticated. Official-site evidence identifies companies, but permission to reuse a particular asset has not been established. Every company/brand therefore uses the required professional name/initials fallback with `logo.status=unavailable`. Some independently checked entities have official logo-source candidate pages recorded; those are not permission grants. Zero authentic-logo coverage is a disclosed outstanding limitation, not disguised with generic icons or fabricated marks.

## Identity/ownership/current-operation cases requiring resolution

- ZM Łuków
- Swiss Energy Pets
- Mars Lietuva
- AS Tukuma Straume
- Bosnet Hadžići
- Gold MG
- GOSBI
- PetEat Ltd
- Trixie
- Padovan
- AL-TEC sh.p.k.
- Inaba
- Schesir
- Pandivere L.T. OÜ
- Bestdog OÜ
- Lahekala OÜ
- Pure Iceland Pet
- Vero pet food
- Zhabinka feed factory
- Almo Nature

## Brands without established owner in the supplied evidence

- AlphaSpirit
- Applaws
- Clever Cat
- Dokas
- Dr. Clauder
- Riverwood
- Baffs Naturals
- Warf Naturals
- ACANA
- ORIJEN
- Rafi
- Swiss Energy Pets
- GOSBI
- Amanova
- Trovet
- Trixie
- Padovan
- Poppins
- Inaba
- Schesir
- Pure Iceland Pet
- Vero
- Almo Nature
- GO! Solutions

## Deduplication and exclusions

The registry keeps local named legal sales entities (e.g. Farmina Germany, Mars Austria, Royal Canin Norway) separate from their global parent groups. Aliases collapse only contextual name variants. Doggy/Bozita/Mjau are brands under PPF Nordics, not three separate factory capacities. PetEat/AZ Group founding2010versus2018 remains unresolved. Ospelt Bendern is in Liechtenstein; Aller’s Danish factory is reported closed2015. Swiss brand origin, Luxembourg “made in” statements and directory classifications do not establish a legal manufacturing facility. The `company-unmatched-rows.txt` audit lists generic headings, country/year tables and unnamed categories that were not converted to invented companies.


## Final asset mapping update

The final asset mapping authenticates four distinct company/brand identities: Mars (explicitly a parent-company mark), Nestlé Purina, Royal Canin and Fressnapf. This yields 4 company entries and 2 brand entries with display-eligible artwork. There are 171 company entries and 183 brand entries with name/initials fallbacks. A legacy Vitakraft image is retained only for audit and is not displayed as current artwork. Source URLs, rights evidence, allowed editorial context and vintage are recorded in `data/logo-sources.json`. These counts supersede the initial zero-logo extraction snapshot above.


## UK PDF enhancement (separate from Word completeness)

Read PDF pages11–15 comprehensively. Added 19 company entries, 8 brand entries and 8 portfolio relationships, all `source_report_only` with PDF page provenance. Existing Pets Choice is deduplicated with the PDF’s “Pet's Choice”; existing Mars, Purina, Hill’s and Royal Canin gain documented GB commercial presence without changing their origin. United Petfood UK Limited remains a separately named entity with legal parent unassigned.

The eight Word reports’ extraction counts are preserved in `wordSourceExtractionCounts`; these PDF additions do not alter Word-source completeness. Product variants from the nutrient table are stored under their brands without inventing extra independent brands. IPN/Inspired Pet Nutrition is absent from these pages and is not added. New founding years, manufacturing start years, capacities, actual output, factories, legal-parent links and shipment amounts remain unassigned. Existing final logo mappings and all prior source/verification records are preserved.


## Final combined registry totals

After the UK PDF enhancement, the combined registry contains 194 entities, 193 brands, 95 manufacturer-role entries (including historical and planned cases), 97 sites or projects, and 251 relationships. Display-eligible artwork maps to 4 company entries and 2 brand entries; 190 companies and 191 brands use fallbacks. The Word-only counts remain separately auditable in company-completeness.json.
