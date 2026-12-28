# XtraLight website

Code for the new site: a home page, a filterable product list, a file library, an engineering
and testing page, application pages, a hazardous location comparison page, and product pages for Opti-Bay, the Round High Bay
Hazardous Location, Viento Flood Large and the VIGOR Vandal Resistant Troffer.
Plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then go to http://localhost:8000.

## What is here

| Path | Purpose |
| --- | --- |
| `index.html` | Home page |
| `products/opti-bay.html` | Opti-Bay product page |
| `resources.html` | File library: spec sheets, IES, Revit and installation instructions |
| `engineering.html` | Lab, accredited methods, IES sources, plant and engineering support |
| `projects.html` | Six published projects with their results |
| `company.html` | Company, history, careers and contact |
| `warranty.html` | Summary of the five-year warranty |
| `reps.html`, `js/rep-data.js`, `js/reps.js` | Rep finder by state or province. Add reps in the data file |
| `applications/index.html` | Links to each application |
| `applications/vigor-correctional.html` | Corrections: VIGOR family by security level, and preliminary VCT data |
| `applications/food-processing.html` | Food processing: luminaires, ingress ratings and plant areas |
| `applications/data-centers.html` | Data centers: luminaires, light levels and controls |
| `applications/xtra-med.html` | Xtra-Med Clean Room Light, preliminary data |
| `products/index.html` | All products, with filters |
| `products/hazardous-location.html` | Compares the five Class I, Division 2 luminaires |
| `products/round-high-bay-hazardous-location.html` | Round High Bay Hazardous Location product page |
| `products/viento-flood-large.html` | Viento Flood Large product page |
| `products/vigor-vandal-resistant-troffer.html` | VIGOR Vandal Resistant Troffer product page |
| `products/` (58 other pages) | One page per product, built from data: specifications, catalog number builder, light distribution, files and similar products |
| `css/site.css` | All styles. Brand colors and fonts are variables at the top |
| `js/product-data.js`, `js/product-list.js` | Data and filters for the product list |
| `js/file-data.js`, `js/file-library.js` | Data and search for the file library |
| `js/product.js` | Shared by product pages: candela plot and project schedule |
| `js/opti-bay.js`, `js/round-high-bay-hl.js`, `js/viento-flood-large.js`, `js/vigor-troffer.js` | Data and catalog number builder for each product |
| `js/product-page.js` | Catalog number builder and light distribution plot for the 58 data-built pages |
| `js/light-data/` | Light distribution values, one file per product, made from the published IES files |
| `css/home.css`, `js/home-page.js`, `images/home/` | Home page only: the hangar opening, photo reveals and search box |
| `images/` | Logo and photos. Product photos are in `images/products/`, named to match the page |

## Series logos

Each product series has one logo file in `images/series/`, such as `vigor.svg` and `xtra-med.svg`.
To update a logo, replace that file and keep its name. Every page picks up the change. The CSS sets
the height, so the new logo can be a different width. The two files there now are placeholders taken
from draft spec sheets.

## Updating ordering options and light data

The 58 data-built pages are made by `page-generator.py`, delivered beside this folder with its two helpers:

- `product_options.py` holds the ordering options, copied from the ORDER LOGIC box on each spec sheet.
- `ies_to_plots.py` turns IES files into `js/light-data/`. It leaves out a file whose output is more than
  twice its lumen package, and prints other mismatches to check.

## Not built yet

- A news section, left out for now at XtraLight's request. The News link opens the current blog
- Sending or exporting the project schedule. It is saved only in the visitor's own browser

## Open items

Each question has a number and says where the answer goes. Pages show missing values as
`[CONFIRM ...]`, so searching the code for `[CONFIRM` finds the ones that are visible.

First answers were added on 2026-12-28 and are marked **Answered** or **Partly** below. Sources are in the
shared answers document. XtraLight has not reviewed them yet.

### Engineering

Hazardous location
- **E1.** What is the temperature class (T-code) of each: RHB HL, VTH HL, VTE HL, VNFL HL, VNFS HL? None of the spec sheets gives one. Goes in `products/hazardous-location.html` and `products/round-high-bay-hazardous-location.html`. **Partly:** VTH HL and VTE HL are T4, from the October 2022 ETL listing. The other three are open. The published VTH HL and VTE HL sheets say +50°C, and up to 10,000 lm for the VTE HL. The listing gives +40°C and 8,500 lm, so the site uses those until engineering checks for a newer listing. The two VTH4-25000L files were removed from the VTH HL file list, because the listing stops at 18,000 lm.
- **E2.** Is the VTE HL offered at 347-480V? Its text says yes, and its ordering guide gives only 120-277V. **Partly:** the site uses 120-277V, which is what the listing covers.
- **E3.** Is the Round High Bay HL rated to +40°C or +50°C? The current site gives both. The pages use +40°C, and +45°C for 12,000 lm. **Answered:** +40°C, and +45°C for 12,000 lm. The pages are right.

Opti-Bay, Viento and VIGOR VVRT
- **E4.** What is the BABA and TAA status of Opti-Bay, Round High Bay HL and Viento Flood Large? Goes on each product page. **Partly:** the sheets say BAA only. The site claims neither BABA nor TAA.
- **E5.** Which wattage is right for the Opti-Bay 27,000 lm with white shade? The IES test note says 208 W and the published figure is 185 W. **Answered:** 185 W. The file scales a 208 W test sample to the catalog output.
- **E6.** What is the EPA of the Viento Flood Large, by mount? Goes in `products/viento-flood-large.html`.
- **E7.** Do the 2019 Viento Flood Large IES files match current product? The 300-size files were tested at 326 to 330 W, and the spec sheet gives 281 to 286 W.
- **E8.** Which optics can the Viento N models be ordered with? The sheet has N data for 15, 30 and AS only, but its sample number is 100N with no optic.
- **E9.** What are the VVRT ambient range and TAA status? Neither is on the spec sheet. Goes in `products/vigor-vandal-resistant-troffer.html`.
- **E10.** Do the VFT IES files apply to the VVRT? The names differ, and there are no files for the 1x4 or the flat lens.
- **E11.** Which is the correct VVRT 2x4 lumen list? The ordering guide lists 3000L twice and leaves out 4000L, which the data table includes.

Unreleased products
- **E12.** Is the VCT rated for wet locations, and at what IP rating? Earlier drafts say wet location and the latest does not. Goes in `applications/vigor-correctional.html`.
- **E13.** What are the VVCF's impact, ingress and location ratings? No spec sheet was found. Goes in `applications/vigor-correctional.html`. **Partly:** the drafts give IK10 for both versions and wet location for the surface version. No IP rating.
- **E14.** What ISO 14644-1 class does Xtra-Med (CRLM) suit, and when are the ISO and NSF listings expected? The draft cites Federal Standard 209E, canceled in 2001. Goes in `applications/xtra-med.html`.
- **E15.** Is the fourth data column on the VCT and CRLM drafts 4500K or 5000K? The table and the ordering guide disagree.
- **E16.** Can IES files be supplied for the VCT, CRLM, VVCF and VVRW? None are available.
- **E17.** Is the ETL listing complete for the VCT and CRLM? The VCT draft marks it as pending. **Partly:** not complete on 2026-10-20.

Food processing and data centers
- **E18.** Which NSF standard and zone applies to each: WDL, Vapor Tight Tube, VTE, VTH, VTS, VTC, VTRF? Goes in `applications/food-processing.html`. **Partly:** the site says NSF Listed only for WDL, VTE and VTH, and gives a zone only for WDL. The VTRF makes no NSF claim. The others say NSF listed components or an NSF rated enclosure.
- **E19.** Do the data center light levels (500 lux horizontal, 200 lux vertical) and the three-level control scheme match the current ANSI/TIA-942? They come from trade articles. Goes in `applications/data-centers.html`. **Partly:** a December 2025 trade article gives the same figures and names TIA-942-C (2024). The standard itself has not been checked.

VIGOR VVRW
- **E23.** Is the VVRW ETL Listed? Its published sheet says so, and engineering wrote in June 2026 that it was not. Goes in `products/vigor-vandal-resistant-wrap.html` and `applications/vigor-correctional.html`.

Across the catalog
- **E20.** What is the BAA and BABA status of every product? On several, the current site's category and page text disagree. The site uses the page text. Data is in `js/product-data.js`. **Partly:** 39 spec sheets were read and the data corrected to match them. The other 27 products still follow their product pages.
- **E21.** What are the missing published values? No ambient range: WDL, ART, ADR, LPR, TRL, SCL, LHR, LHF, LRW, RAL, VES, WAI, Opti-Troffer, High Ambient Strip and others. No output range: VNFS, ART, High Ambient Strip and the selectable models among others. A `null` in `js/product-data.js` marks each one. **Partly:** output added for nine products and ambient range for three. Ranges still missing are marked `null`.
- **E22.** What is the right file for High Ambient Strip HAS8-6000L? The link opens a file named HAS8-10000L.

From the ordering guides and IES files
- **E24.** Listing agency. These sheets say "Complies with UL 1598 and CSA C22.2" or similar, but name no listing agency (ETL or UL). Is each one ETL Listed? Opti-Bay, SHB, HPH, LHR, LHF, WDL, High Ambient Strip, VTC, VTH, VTR, VTRF, VTS, Vapor Tight Tube, OPT, RAL, SCL, SLL Guardian, VLB bollard, GLL garage light, VNTW Wildlife, PGLC PowerGrove, and the retrofit kits RTK, LRK, BCK, RCK and RSK. Page: makes no listing claim for these.
- **E25.** VLB bollard voltage. Text says 120-277V. Ordering guide offers HVD, 347-480V. Page: specification says 120-277V, ordering options show both.
- **E26.** GLL garage light voltage. Text says 120-277V. Ordering guide offers 48D, 480V. Page: specification says 120-277V, ordering options show both.
- **E27.** VTE 2 ft packages. Ordering guide lists 2,000, 3,500 and 4,000 lm. Data table also gives 3,000 and 5,000 lm, and a 3,000 lm IES file is published. Which can be ordered? Page: ordering guide list.
- **E28.** VTC sample number. Sheet prints VCT4-5000L-50K-DIM. VCT is the VIGOR Correctional Troffer. Should it be VTC4? Page: VTC4.
- **E29.** LHR sample number. The High Bay Recessed sheet prints an LHF24 sample number, and the only IES file on both LHR and LHF pages is an LHF file. Is there an LHR file? Page: builds LHR numbers and says the file is for the LHF.
- **E30.** VTS microwave sensor. Ordering guide lists MCR, but footnote 1 limits it to 8 ft, and the VTS comes only in 4 ft. Page: MCR is left off.
- **E31.** VNT Wildlife small size. Ordering guide says model 50. The data table (with shield) says 60. Page: 50.
- **E32.** VNTW Wildlife. Approvals say IP65, and the construction text says the lens is IP66. The battery footnote refers to models 60 and 80, but the models are 25, 50 and 75. The footnote also prints "-40°C/-104°F", and the sample number (VNTW-8000L-30K-...) is not one of its models. Which are right? Page: IP65, and no battery temperature limits.
- **E33.** Smart sensor S7 coverage. SHB, LRS, LPR, SPS, High Ambient Strip and GLL sheets say 40 ft high, 20 ft diameter. RHB, VTH, VTE, VTR, VTS and VTC sheets say 40 ft high, 100 ft diameter. Which is right? Page: gives mounting height only.
- **E34.** Catalog number format. Sheets differ within a series. VTR sample drops the L ("15000"), its model list has it. Vesica sample runs the distribution into the driver ("DIM55"). ADR sample uses 7500L, which is not a listed package. VTH Wildlife sample is a standard white-light number. Vapor Tight Tube orders as UNV, but its IES files say DIM. What are the correct formats? Page: follows the model lists, and the Vesica sample.
- **E35.** Range differences between the website and the sheets. The current site says LHR and LHF are offered at 347-480V; their sheets give only 120-277V. The WAI sheet conflicts with itself: its text says 120-277V or 347-480V, and its ordering guide gives only 120-277V. The site gives lower top outputs than the ordering guides for SPS (20,000 lm), VNT (65,000 lm) and VNTW (15,000 lm). Are the sheets current? Page: follows the sheets. For the WAI, the specification shows both voltages and the ordering options show 120-277V.
- **E36.** WAI footnotes. The Stairwell Angle Wrap sheet has notes on ultrasonic sensors, multi-level dimming and tunable white, none of which are in its ordering guide. Are they offered? Page: left off.
- **E37.** SHB-20000L-40K-DIM-A IES file. The Slim High Bay aisle file computes to about 199,700 lm at 128 W, ten times too high. The decimal point in its multiplier is likely misplaced. Page: the file is left out of the plot, the product page and the file library.
- **E38.** SHB-65000L-40K-DIM-NOL-HE. The file says 39 W for 65,096 lm. The other 65,000 lm HE files say 394 W. Is it a missing digit? Page: shows the plot without watts.
- **E39.** OPT24-5000L-40K-DIM-90W and OPT22-3000L-40K-DIM-90B. The first says 20 W for 5,014 lm, while the black version says 32 W. The second says 30 W for 2,762 lm, while the white version says 20 W. What are the right watts? Also, the 5,000 lm black optic file gives more light (5,409 lm) than the white one (5,014 lm), the reverse of every other package. Page: shows both plots without watts.
- **E40.** TRL24-P1-CS-DIM-PFA, LOW and MED files. They look swapped. LOW computes to 4,687 lm at 24 W and MED to 3,726 lm at 32 W. The MED file is also labeled P21 inside. Page: leaves both plots out.
- **E41.** VTH2-220-AMB-DIM-SCA-STD-WS (VTH Wildlife). Named as a 2 ft model, labeled VTH4-220 inside, and 220 is a 4 ft model on the sheet. Page: leaves the plot out.
- **E42.** RTD22-3000L-40K-DIM and RTD24-4500L-40K-DIM. Inside, both are labeled as Espen troffer door kits (VEKT2X2H-840 and VEKT2X4L-840). Are these XtraLight products, and is the data valid for today's RTD? Page: shows them as published.
- **E43.** Labels that don't match the file name. LRS4-5000L and LRS8-5000L are labeled 6000L inside, though their output is right for 5000L. OPT22-2500L-90B is labeled 2000L. The ART files are labeled ARC. RAL-5-2000L carries an old catalog number and 34.4 W for 2,328 lm. Can these be reissued? Page: shows them as published.
- **E44.** Report numbers shared by different outputs. Several files give a test report number, not "Extrapolated", though many lumen packages share one report. ATAL033727 covers Vesica files from 4,280 to 20,264 lm, and ATAL039806 covers SHB files from 40,185 to 65,096 lm. Which package was tested under each report, and should the others say extrapolated? Page: says "Test report" with the number, and does not say "measured".

### Test lab and plant

- **L1.** When does the NVLAP accreditation (Lab Code 201019-0) run to? Goes in `engineering.html`.
- **L2.** What is the thermal chamber used for, and what is its range? Goes in `engineering.html`. **Partly:** used for thermal testing across the operating range. Its own range is open.
- **L3.** How should ATAL be described: XtraLight's in-house lab, or a third party? The draft corrections page and About Us disagree. **Partly:** the site now says "the test lab on XtraLight's Houston site" and claims neither in-house nor third party.
- **L4.** May the site explain that some IES files are extrapolated? Of 281 files read on 2026-12-28, 135 give a report number and 146 say extrapolated. The count is of report numbers, not of measured models: see E44.
- **L5.** Does the lab section meet NVLAP's rules for citing its accreditation? **Answered:** show the lab code wherever NVLAP is named, say accredited and never certified, and do not imply NVLAP endorses a product. The page follows this.
- **L6.** What equipment is in the plant today? The published list dates from 2023. Goes in `engineering.html`. **Answered:** updated from the 2026 capabilities deck.
- **L7.** What are the usual photometric layout turnaround and custom sample lead time? Goes in `engineering.html`.

### Sales and marketing

- **M1.** Which product families should lead the site? The draft assumes hazardous location, Opti-Bay, Viento and VIGOR.
- **M2.** When will the VCT, VVCF and Xtra-Med be released? Their pages must stay off the live site until then. **Partly:** the internal target is Q1 2027, with no firm date. It is not shown on the site.
- **M3.** What are the final family names for the food grade and data center luminaires? No decision was found, so the pages use none.
- **M4.** Are the suggested uses right? Check the hazardous location page, the four application pages and the security levels on the corrections page.
- **M5.** Does the Gotham license cover web use? Montserrat and Barlow Condensed stand in for it.
- **M6.** Can original product photos, project photos and lab photos be supplied? The current ones are reduced copies from the current site. On its case study page, the port, flooring and cosmetics photos look like the same building, and the Sparr and Par Mar photos may be swapped, so the new Projects page uses only two pictures. The data center photo may be a stock picture.
- **M7.** When will the new series logos arrive, and for which series? They go in `images/series/`.
- **M8.** What are the rep names, territories and contacts for every state and province? The rep finder has only the three California entries the current site showed, and Nevada from one of them. Goes in `js/rep-data.js`.
- **M9.** Which projects should be shown, which customers can be named, and are the published savings per year? The current site lists 52 case studies. Six are used. Goes in `projects.html`.
- **M10.** Should the four custom projects and the kits for other makers' decorative outdoor fixtures stay off the product list?

- **M11.** Who should be listed as company leadership? About Us gives names that may be out of date, so the page shows none. Goes in `company.html`.
- **M12.** Are there open positions to list, and who should receive applications? Goes in `company.html`.
- **M13.** May the site show the Banyan hangar photo? **Answered:** XtraLight cleared the shortlisted photos on 2026-12-28. The home page uses the version with the sign lettering removed (`images/home/hangar.jpg`).
- **M14.** Is the car lot photo (`dc-outdoor.jpg`) stock? **Answered:** no. It matches XtraLight's own photos of the Mac Haik Auto Direct dealership. Do not use it in a way that suggests a data center.
- **M15.** Can the current white-lettering logo be supplied? **Partly:** only a 2013 vector without the "LED Lighting Solutions" line was found.
- **M16.** Can full-size photos be supplied of a hazardous location, a correctional or school corridor, a high-rack warehouse and the test lab? **Partly:** large jail and warehouse photos exist, and one 1,440 px lab photo (`Goniophotometer.jpg` in SharePoint). None is confirmed as a hazardous location, and usage rights are unconfirmed.

- **M17.** Is the pump room in the home page photo (`images/home/pumps.jpg`, from the Marathon project) a hazardous location? The photo opens to the Round High Bay Hazardous Location, so the page calls it only "Industrial plants".

### Website vendor

- **V1.** Will the new site run on WordPress, and in what format should the pages be handed over?
- **V2.** Can the product and file data come from the WordPress catalog, so each fact has one source?

### Corrections to make on the current site and spec sheets

- Add ETL Listed to the VTH HL and VTE HL spec sheets. XtraLight confirmed the listing on 2026-12-28.
- Check the ambient, output and voltage limits on the VTH HL and VTE HL spec sheets against the ETL listing (E1, E2).
- Remove the twist-lock receptacle from the Viento Flood Large HL sheet. No controls are offered on hazardous location products.
- Remove the NSF claim from the VTRF sheet and pages. Only its enclosure is rated.
- Check the ETL Listed claim on the VVRW sheet (E23).
- Correct the hazardous location category page. It says "Explosion-proof and UL certified", but the products are Division 2 and ETL Listed.
- Correct About Us. It says 50 types of testing, one of 36 labs and a 10-year warranty. The lab's site lists 14 test types, and the warranty page says five years.
- Replace the certificate PDFs on ata-labs.com, which do not open in a browser.
- Fix two dead links: `2017/06/Adjustable-Cable-Hanger.pdf` (three Vapor Tight High Bay pages) and `2018/05/VNT-HouseSideShield.pdf` (Viento Area Wildlife).
- On the draft corrections page, limit the IK10 claim. The VVRT has it only with the flat lens.

### Work left for the site itself

- Before launch: keep the corrections and Xtra-Med pages off the live site until those products are released (M2). The home page and Applications page link to both, so remove those links too if the site launches first.
- Host the spec sheets, IES and Revit files with the new site. They still load from the current one.
