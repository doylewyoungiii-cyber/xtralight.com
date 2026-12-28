# XtraLight website

Starter code for the new site: a home page, a filterable product list, a file library, an engineering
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
| `css/site.css` | All styles. Brand colors and fonts are variables at the top |
| `js/product-data.js`, `js/product-list.js` | Data and filters for the product list |
| `js/file-data.js`, `js/file-library.js` | Data and search for the file library |
| `js/product.js` | Shared by product pages: candela plot and project schedule |
| `js/opti-bay.js`, `js/round-high-bay-hl.js`, `js/viento-flood-large.js`, `js/vigor-troffer.js` | Data and catalog number builder for each product |
| `js/home.js` | Search box. Opens a product page or the product list |
| `images/` | Logo and photos |

## Series logos

Each product series has one logo file in `images/series/`, such as `vigor.svg` and `xtra-med.svg`.
To update a logo, replace that file and keep its name. Every page picks up the change. The CSS sets
the height, so the new logo can be a different width. The two files there now are placeholders taken
from draft spec sheets.

## Not built yet

- Rep finder
- Pages for most products. The list links to the current site for those
- Links set to `#`, which are pages that do not exist yet
- Sending or exporting the project schedule. It is saved only in the visitor's own browser

## Before launch

- Confirm BABA and TAA status for Opti-Bay. Both show `[CONFIRM STATUS]`.
- Check the 27,000 lm white-shade IES file. Its test note says 208 W and the published figure is 185 W.
- Add the temperature class (T-code) for all five hazardous location luminaires. None of their spec sheets gives one. The pages show `[CONFIRM T-CODE]`.
- Confirm BABA and TAA status for the Round High Bay Hazardous Location and the Viento Flood Large.
- Confirm VTE HL voltage. The text gives 120-277V or 347-480V, and the ordering guide gives only 120-277V.
- Add ETL Listed to the VTH HL and VTE HL spec sheets. XtraLight confirmed the listing on 2026-12-28, but the sheets do not say it.
- Check the Viento Flood Large IES files. The 300-size files were tested at 326 to 330 W, and the spec sheet gives 281 to 286 W. The pages use the files only for beam shape.
- Add EPA for the Viento Flood Large. The page shows `[CONFIRM EPA]`.
- Confirm which optics the Viento N models can be ordered with. The sheet has N data for 15, 30 and AS only, but its sample number is 100N with no optic.
- Confirm the VIGOR ambient range and TAA status. Neither is on the spec sheet.
- Fix the VIGOR spec sheet ordering guide. It lists 3000L twice for the 2x4 and leaves out 4000L, which the data table includes.
- Confirm that the VFT IES files apply to VVRT. The names differ, and there are no files for the 1x4 or the flat lens.
- Check BAA and BABA status across the catalog. On several products the current site's category and page text disagree. The list uses the page text only.
- Review `js/product-data.js`. It was read from the current product pages. The four custom projects and the kits for other makers' decorative outdoor fixtures are left out.
- Do not publish the VIGOR Correctional and Xtra-Med pages until those products are released. Their data comes from spec sheets marked preliminary (Rev. 102026).
- Confirm whether the VCT is rated for wet locations. Earlier drafts say so and the latest does not. The page shows `[CONFIRM RATING]`.
- Confirm VVCF ratings and supply its spec sheet. None was found.
- Correct the draft corrections page if it is reused. It says IK10 applies across the VIGOR family, but the VVRT has it only with the flat lens. It also calls ATAL a third party, but About Us calls it the in-house lab.
- Give the Xtra-Med clean room class under ISO 14644-1. The draft sheet cites Federal Standard 209E, which was canceled in 2001, and marks ISO and NSF as pending.
- Fix the color temperature mismatch on the VCT and CRLM drafts. The data table says 4500K and the ordering guide says 5000K.
- Supply IES files for VCT, CRLM and VVRW. None are available.
- Confirm the NSF standard and zone for each food processing luminaire.
- Check the data center light levels and the three-level control scheme against the current ANSI/TIA-942. They come from trade articles, not the standard.
- Have sales review the suggested spaces on all four application pages. The corrections ones follow the October 2026 draft page. The rest are drafts.
- Link the home page's Applications menu item to `applications/index.html`, once its new design is chosen.
- Fix two dead links on the current site: `2017/06/Adjustable-Cable-Hanger.pdf` (three Vapor Tight High Bay pages) and `2018/05/VNT-HouseSideShield.pdf` (Viento Area Wildlife). The library leaves them out.
- Check the High Ambient Strip IES files. On the current page the link named HAS8-6000L opens a file named HAS8-10000L.
- Review `js/file-data.js`. It was read from the current product pages, and the files still load from the current site.
- Have sales review the suggested uses on the hazardous location page, such as pump rooms and tank farms. They are drafts.
- Confirm the upper ambient limit for the Round High Bay Hazardous Location. The current site gives both +40°C and +50°C. This code uses +40°C.
- Link the home page's Engineering & Testing menu item and its "See how we test" button to `engineering.html`. The home page was left alone while its new concepts are in review.
- Add photos of the test lab to the home page and `engineering.html`.
- Confirm the lab's accreditation dates. The certificate PDFs on ata-labs.com do not open in a browser, so replace them with ordinary PDFs.
- Correct the About Us page on the current site. It says the lab is accredited for 50 types of testing, one of 36 labs, and backs a 10-year warranty. The lab's own site lists 14 test types, and the warranty page says five years.
- Confirm the thermal chamber's use, the plant equipment list (published in 2023), layout turnaround and custom sample lead time. `engineering.html` marks each one.
- Confirm the wording on extrapolated IES files. Of 281 files read on 2026-12-28, 135 give a report number and 146 say extrapolated. All 281 name ATAL as the lab.
- Check NVLAP's rules for citing its accreditation before publishing the lab section.
- Confirm the Gotham web license. Montserrat and Barlow Condensed stand in for it.
- Replace the photos with the original files. These are reduced copies from the current site.
