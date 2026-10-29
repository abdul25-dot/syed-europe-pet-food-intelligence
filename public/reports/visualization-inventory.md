# Visual Analytics Studio implementation inventory

The React application implements local analytical equivalents. It does not claim a native Power BI host or authenticated Microsoft/Esri integrations. The Studio uses observed WITS/UN Comtrade HS230910 records, documented manufacturer-registry counts and available pet populations. Missing measurements remain missing. Country selections, year and unit connect to the visuals; country marks support drill-through where meaningful.

| # | Requested visual | Implemented behavior | Dependency / qualification |
|---:|---|---|---|
| 1 | Stacked bar | Horizontal import/export stacks by reporter | Stacks mean gross recorded trade, including intra-European flows |
| 2 | Stacked column | Vertical import/export stacks | Same gross-flow scope |
| 3 | Clustered bar | Side-by-side horizontal import/export comparisons | Top14 known import reporters in selection |
| 4 | Clustered column | Side-by-side vertical comparisons | No missing-value imputation |
| 5 | 100% stacked bar | Imports/exports divided by each reporter's matched gross trade | Requires both observations and positive denominator |
| 6 | 100% stacked column | Vertical normalized composition | Same matched-pair requirement |
| 7 | Line | Country export histories2022–2025 | Up to8 selected countries; gaps remain gaps |
| 8 | Area | Selected-reporter imports/exports over time | Constant cohort with both flows available in every2022–2025 year |
| 9 | Stacked area | Gross imports/exports over time | Constant matched cohort; not market size or external-EU trade |
| 10 | Line and stacked column | Gross-flow columns plus net-export line | Net balance uses the same constant2022–2025 reporter cohort as both flows, separate scale |
| 11 | Line and clustered column | Side-by-side imports/exports plus net line | Same constant-cohort definition |
| 12 | Ribbon | Thick rank-band trajectories2022–2025 | Web rank-line equivalent, not Power BI's native ribbon; up to10 constant-cohort reporters |
| 13 | Waterfall | Focused country's exports less imports equals net balance | Custom ECharts rectangles preserve negative endpoints |
| 14 | Funnel | Tapered country-import ranking | Concentration/ranking, explicitly not conversion stages |
| 15 | Scatter | Imports versus exports, clickable country observations | Only matched country pairs |
| 16 | Pie | Selected-reporter imports composition, with Other | Not a reconciled Europe external-import total |
| 17 | Donut | Same composition with ring geometry | Observed imports only |
| 18 | Treemap | Reporter tiles sized by imports | Country drill-through |
| 19 | Table | Trade values/weights and manufacturer-registry coverage | Country flags and drill-through |
| 20 | Matrix | Country ×2022–2025 export observations | Unavailable cells remain labelled |
| 21 | Card (New) | Connected imports, exports, balance and coverage cards | Web card equivalent; matched reporters specified |
| 22 | Card (Classic) | Focused country import KPI | Country/year/unit explicit |
| 23 | Multi-row card | Compact selectable country summaries | Country flags and unavailable values |
| 24 | Map | Interactive sourced world/country geometry | Platform GeoMap, Natural Earth assets |
| 25 | Filled map | Annual country import choropleth | Missing values visually distinct |
| 26 | Azure Map | Functional local geographic equivalent | Native Azure Maps requires supported configuration, credentials and applicable terms; not installed |
| 27 | Shape map | Sourced country polygon choropleth | Local geographic shape equivalent |
| 28 | ArcGIS Maps for Power BI | Functional local sourced-geometry equivalent | Native ArcGIS requires supported host, account and licensing; no ArcGIS integration claimed |
| 29 | Slicer (New) | Searchable flag/country chips with connected chart | Selection actively filters Studio views |
| 30 | Slicer (Classic) | Flagged multiple-selection list with connected chart | Clear selection restores full scope |
| 31 | Gauge | Exports / (imports + exports), percent | Focus country; requires matched nonzero denominator |
| 32 | KPI | Export level, trend and matched prior-year change | No growth computed from missing/zero prior value |
| 33 | Decomposition tree | Expand imports into reporter countries and sourced suppliers | Customs hierarchy, not causal decomposition; supplier nodes in USD |
| 34 | Key influencers | Ranked Pearson associations with exports | Descriptive correlation, not causal influence; matched sample count displayed; capacity unavailable when undisclosed |
| 35 | Smart narrative | Deterministic ranking, coverage and balance summary | Recomputed from current filters; no generated causal claims |
| 36 | Q&A | Bounded local queries for rankings, balance, coverage and counts | Explicitly deterministic parsing; unsupported questions explain supported scope |
| 37 | R script visual | Browser scatter plus reproducible base-R script/data download | Browser does not execute R; no native R runtime integration claimed |
| 38 | Python visual | Browser scatter plus Python/Matplotlib script/data download | Browser does not execute Python; downloaded script requires Python3/Matplotlib |
| 39 | Power Apps for Power BI | Local evidence-review form and saved review queue with export | Native Power Apps needs environment/authentication/licensing. Local data saved only in browser storage |
| 40 | Power Automate for Power BI | Manual local deficit-screen rule, result export and rule JSON | Native Power Automate needs authenticated configured flows. No remote notifications/scheduling claimed |
| 41 | Paginated report | Paged trade table, CSV and all-rows browser print/PDF | Functional web equivalent, not Power BI Report Builder/server pagination |

Supplemental views provide a country-year heatmap, USD supplier Sankey, force-directed bilateral network, manufacturer-coverage bubbles, six-country small multiples and a manufacturer-registry comparison chart. Plant output/capacity is never fabricated to fill a visual. Supplier diagrams are USD even when other chart units are tonnes, and this qualification is visible.

Native Azure, ArcGIS, Power Apps, Power Automate, R and Python dependencies are disclosed in the corresponding visual panel. The local evidence-review and rule tools do not send messages or modify external systems.
