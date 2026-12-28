# XtraLight website

Starter code for the new site: a home page, a hazardous location
comparison page, and product pages for Opti-Bay and the Round High Bay
Hazardous Location.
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
| `products/hazardous-location.html` | Compares the five Class I, Division 2 luminaires |
| `products/round-high-bay-hazardous-location.html` | Round High Bay Hazardous Location product page |
| `css/site.css` | All styles. Brand colors and fonts are variables at the top |
| `js/product.js` | Shared by product pages: candela plot and project schedule |
| `js/opti-bay.js`, `js/round-high-bay-hl.js` | Data and catalog number builder for each product |
| `js/home.js` | Series code lookup, for the pages built so far |
| `images/` | Logo and photos |

## Not built yet

- Product search, rep finder, product filters and the file library
- Links set to `#`, which are pages that do not exist yet
- Sending or exporting the project schedule. It is saved only in the visitor's own browser

## Before launch

- Confirm BABA and TAA status for Opti-Bay. Both show `[CONFIRM STATUS]`.
- Check the 27,000 lm white-shade IES file. Its test note says 208 W and the published figure is 185 W.
- Add the temperature class (T-code) for all five hazardous location luminaires. None of their spec sheets gives one. The pages show `[CONFIRM T-CODE]`.
- Confirm the listing for VTH HL and VTE HL. Their spec sheets do not name a listing agency.
- Confirm BABA and TAA status for the Round High Bay Hazardous Location.
- Confirm that option code `34` is the 3/4 in. NPT pendant adapter. The RHB HL spec sheet does not define it.
- Confirm VTE HL voltage. The text gives 120-277V or 347-480V, and the ordering guide gives only 120-277V.
- Have sales review the suggested uses on the hazardous location page, such as pump rooms and tank farms. They are drafts.
- Confirm the upper ambient limit for the Round High Bay Hazardous Location. The current site gives both +40°C and +50°C. This code uses +40°C.
- Add a photo of the test lab.
- Confirm the Gotham web license. Montserrat and Barlow Condensed stand in for it.
- Replace the photos with the original files. These are reduced copies from the current site.
