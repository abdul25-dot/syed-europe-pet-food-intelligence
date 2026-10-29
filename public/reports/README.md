# European Pet Food Intelligence Platform

The application covers all 40 requested country profiles and preserves the distinction between directly retrieved evidence, claims in the supplied documents, published estimates, conflicts and missing values. Research was assembled before dashboard development. The evidence snapshot was checked on 29 October 2026.

## Deliverables

- `platform/`: complete React, TypeScript and Vite application, production build and dependency lockfile.
- `data/`: country, company, brand, factory, relationship, market, annual trade, bilateral trade, source, logo and discrepancy registries.
- `research/extracted/`: complete text/table extraction and nine original-file SHA-256 hashes.
- `research/verification/`: actual retrieved WITS and company evidence snapshots, including recorded failed retrievals.
- `research/official/`: association publications retrieved for verification.
- `reports/`: discrepancy report, company completeness and validation, visualization inventory, methodology and deployment instructions.
- `scripts/`: reproducible extraction, parsing and web-data assembly pipeline.

## Evidence coverage and limits

There are 40 country profiles, 194 company or unresolved brand-identity entries, 193 brands, 97 facility/project records and 251 relationships. The initial Word extraction found 175 company entries and 184 brands; one further brand was independently identified on Kormotech's official site. The UK PDF enhancement adds 19 company entries and 8 brands, with explicit PDF page provenance and source-only status. Manufacturer-role entries include operating, historical, planned and directory-only cases; they are not an estimate of active industry establishments.

The direct WITS snapshot contains 292 annual reporter rows for 2022–2025 across 38 countries, plus 935 selected bilateral import rows from 32 reporters. The partner snapshot is mostly 2025, with Ukraine retained at 2024. Belarus and Kosovo do not have primary annual reporter records in the retrieved snapshot. Missing records and quantities are not zero. Turkey's reported 2025 export-world zero weight is quarantined because it conflicts with nonzero partner weights.

The supplied documents yield 6,281 evidence/metric records, including 386 typed market observations, and 2,499 trade measures. Among annual report measures that could be reconciled, 828 agree with primary WITS within rounding; 18 are missing/invalid in both; 90 have no retrieved primary counterpart. WITS and UN Comtrade share one underlying source family; this is not independent corroboration by two publishers. The 675 links listed in source documents have not all been independently opened.

Seventeen directly read association/primary publications support the added market and population observations. National association data and FEDIAF can share the same evidence. Their agreement does not automatically count as independent corroboration. FEDIAF's 2026 publication reports 2024 data across 41 countries, overlapping 39 of the requested markets. Its €29.4bn and 8.6m-tonne headline is not a 40-country platform total.

Four distinct company/brand identities have display-eligible logo artwork, including an explicitly labelled parent-company mark. Source and rights details are in `data/logo-sources.json`. Remaining entities use initials/name placeholders; a legacy Vitakraft image is retained in the asset audit and excluded from current display. No blanket trademark license or sponsorship is implied.

Most manufacturer facts, individual market shares, plant capacities and commercial relationships still rely on source-report evidence. Exact primary checks cover selected capacity/output/opening claims, not every field of every company. No company-level shipment values are established. Facility coordinates were not disclosed in the reports, so no precise factory pins have been invented.

No 2026 full-year value or unverified YTD series has been generated. A 2026 publication is not treated as a 2026 reporting period. Retail-market, producer-turnover, production and customs measures cannot be added together. All requested Microsoft-native visual integrations require separately provisioned services and credentials; the application provides qualified web equivalents and states the remaining dependencies.

This is a functioning research platform with explicit verification gaps. It should not be described as exhaustively independently verified or as a complete official census of the industry.
