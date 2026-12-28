# XtraLight website

Starter code for the new site: a home page and the Opti-Bay product page.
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
| `css/site.css` | All styles. Brand colors and fonts are variables at the top |
| `js/opti-bay.js` | Opti-Bay data, catalog number builder, candela plot and project schedule |
| `images/` | Logo and photos |

## Not built yet

- Product search, rep finder, product filters and the file library
- Links set to `#`, which are pages that do not exist yet
- Saving or sending the project schedule. It clears when the page reloads

## Before launch

- Confirm BABA and TAA status for Opti-Bay. Both show `[CONFIRM STATUS]`.
- Check the 27,000 lm white-shade IES file. Its test note says 208 W and the published figure is 185 W.
- Confirm the upper ambient limit for the Round High Bay Hazardous Location. The current site gives both +40°C and +50°C. This code uses +40°C.
- Add a photo of the test lab.
- Confirm the Gotham web license. Montserrat and Barlow Condensed stand in for it.
- Replace the photos with the original files. These are reduced copies from the current site.
