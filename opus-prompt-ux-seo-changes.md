# Prompt: finish the UX and SEO work on the new XtraLight website

You are finishing a set of UX and SEO changes to a new website for XtraLight, a Houston manufacturer of LED luminaires. The site replaces the current WordPress site at www.xtralight.com, which reads like an online shop. The new one has to win over the people who specify lighting: electrical engineers, lighting designers and electrical contractors. They arrive with a catalog number or a requirement, they want the spec sheet, IES file and ratings fast, and they will check any number against the spec sheet. A wrong or vague figure costs the company the specification, so accuracy matters more than polish.

A review produced a list of changes. Part of that list was carried out on 2026-12-28 by another session, and nobody has independently checked that work yet. So your job has three parts, in this order: verify what was done, finish what was not, and add fixture pictures to the application pages.

## What you are working with

- A static site in plain HTML, CSS and JavaScript, about 77 pages, with no framework. Keep it that way: the outside vendor who maintains the current site will maintain this one.
- Code package: `xtralight-website.zip`. The `README.md` inside lists the open questions for XtraLight (numbered E, L, M, V) and a section "Work left for the site itself". Read the README first and treat it as the record of the current state. Where it disagrees with this prompt about what is already done, look at the code and go by what you find.
- Generators beside the zip: `page-generator.py` (builds the 58 data-driven product pages and runs `build-home.py` for the home page), `product_options.py` (catalog number options per product), `ies_to_plots.py`, and `finish.py`, which runs last and adds the search tags, sitemap and static lists, with the site address in one variable. Product data is in `js/product-data.js`, file data in `js/file-data.js`. **Change the generators and data, then regenerate. Do not hand-edit a generated page**, or the next run will undo your work.
- Four product pages are hand-built and are the standard to match: `products/opti-bay.html`, `products/round-high-bay-hazardous-location.html`, `products/viento-flood-large.html`, `products/vigor-vandal-resistant-troffer.html`.
- Review findings with evidence: `fable-review-findings.md`. Numbers in square brackets below refer to it.
- Photos already collected for the site are in the `website-photos` folder, with `SOURCES.md` saying where each came from.

## Rules that apply to every change

- **Do not invent or infer product facts.** Every rating, temperature, weight, listing and compliance statement must come from the product's published spec sheet. Where the sheet is silent, use the agreed missing-value wording. Do not fill a gap with a typical value.
- **Do not remove a `[CONFIRM ...]` marker** unless you replace it with a fact you can cite from the spec sheet. The markers track questions open with XtraLight engineering.
- **Unreleased products stay out of search.** `applications/vigor-correctional.html` and `applications/xtra-med.html` describe products that are not released. They must keep their no-index tag, stay out of the sitemap, and keep their preliminary wording.
- Keep the brand look from the 2020 style guide: blue #0079C1, black, white, the existing type. Do not redesign pages or change the approved home page opening and photo reveals.
- No news section.
- If you need files from www.xtralight.com, go slowly, a few requests at a time. The site started refusing requests during the review.
- Do not publish anything to the live site and do not contact anyone at XtraLight or the vendor.

## Part 1: verify what was already done

These were reported done. Check each one in the code and in a browser, fix what falls short, and say in your report what you found. Do not redo work that passes.

1. **Product list and file library readable without scripts.** `products/index.html` should link to all 66 products and `resources.html` should list the files with scripts turned off, and the filters and search should still work with scripts on.
2. **`sitemap.xml`, `robots.txt`, `404.html`.** The sitemap should hold every indexable page and neither unreleased page.
3. **Canonical link, share tags and favicon on every page.** The two unreleased pages have no canonical; decide whether that is right alongside no-index and say why.
4. **Structured data.** Product pages and the home page carry JSON-LD. Check it parses, and that it states nothing that is not visible on the page and nothing still marked `[CONFIRM]`. Breadcrumb data was asked for and may be missing; add it where pages show breadcrumbs.
5. **Titles and descriptions.** They were rewritten and now have two problems. Many titles are too long to display (79 to 91 characters, for example "Low Profile Recessed Troffer Selectable LED luminaire (LPR), 3,019 to 10,632 lm | XtraLight"), and some read badly ("Wash Down Luminaire LED luminaire"). Others were not rewritten at all ("PowerGrove LED Canopy (PGLC)", the retrofit kits, the exit and emergency pages, the four lead pages). Bring every product title to about 60 characters or fewer, without repeating a word, using what a specifier types: product type, LED, series code, and one defining fact. Descriptions 120 to 155 characters, each unique.
6. **Catalog number search.** It should now match on series prefix in the product list, the file library and the home page lookup. Test with a number produced by every product page's own builder, not a hand-picked sample.
7. **Phone menu.** A Menu button appears at 1240 px and below. Check it with keyboard and screen reader, check that "Find a rep" stays reachable, and look closely at the header between 1241 and 1400 px, where the full navigation is at its tightest.
8. **Builders.** Sensor controls and emergency batteries are now one choice at a time, and the builder selects the closest light plot. Check each against the order logic on that product's spec sheet.
9. **Search box in the header of every page**, and **one wording for missing values** ("See spec sheet", with `[CONFIRM ...]` kept only for open engineering questions). Check both across all pages.
10. **Nothing regressed.** Every page still has exactly one h1, no broken internal links or anchors, no horizontal overflow at 1366, 900 and 390 px, and no script errors. The home page opening and four photo reveals still work at desktop width, stack on phones and stay still under reduced motion.

## Part 2: finish what was not done

11. **Bring the 58 generated product pages up to the four lead pages** [20]. This is the largest item. From each spec sheet add: listing agency (ETL Listed or UL Listed, exactly as the sheet words it), CRI, dimming, warranty, mounting, construction, weight, the wattage and efficacy table, and BAA, BABA and TAA where the sheet states them. Replace the generic intro sentence ("An industrial luminaire with packages from...") with one or two sentences built from that product's own data. Work product by product from the sheet.
12. **Larger product photos.** Most are 450 to 700 px wide, too small for a sharp screen or image search. Where a larger original exists in `website-photos` or on the product's current page, use it at about 1,200 px wide. Where none exists, list the product as needing a photo from XtraLight. Do not enlarge a small image.
13. **Speed.** Offer the large home page photos in a modern format with a JPEG fallback, and add width and height to any image missing them. The home page carries 2.6 MB of images.
14. **The cord option's literal "-XX"** in the builders [25]. Replace it with a real length choice from the spec sheet, or a clearly labelled placeholder. Also add the Opti-Bay options that its own page text mentions and its builder lacks (SDT, EM20, S2, S3, S7, PND12, PND34, cord) [2], and make Round High Bay mounting (HK, TN, 34, 12) one choice if it is not already.
15. **Plots for area and roadway distributions** [27] (CitySaver, Viento Area types 2M, 3M, 4M, 5S, Wash Down WS). They draw only the 0 to 180 and 90 to 270 planes, so the stated peak is far above anything drawn. Draw the plane that contains the peak, or state the horizontal angle the peak is in. Make plot labels legible at phone width.
16. **Phone layouts of comparison tables** [28]. The Vapor Tight High Bay page runs nearly 10,000 px on a phone and the product list over 23,000 px. Use a horizontally scrolling table with a fixed first column, or collapse rows, whichever keeps the figures comparable.
17. **A contact form page** for layout, quote and sample requests, linked from the calls to action that are now email links. Build the form and its fields only. Do not connect it to any service; note in the README that the vendor connects it.
18. **Redirect map.** A draft is in `redirect-map-draft.csv`, but its current-site addresses were assumed, not read from the live site. Confirm each old address against the live site's own sitemap if you can reach it, reading slowly, and mark any row you could not confirm. This is the most important SEO item for launch, because without it the current site's rankings and inbound links are lost. The vendor implements it.

## Part 3: fixture pictures on the application pages

XtraLight wants more pictures of the fixtures in the application sections, and wants the other application pages to be like the VIGOR one.

19. Look first at `applications/vigor-correctional.html`. It leads with the fixture itself and its series logo, so a reader sees the product at once. `applications/food-processing.html` and `applications/data-centers.html` show one photo of a place and no fixture at all, and `applications/xtra-med.html` shows one. Bring those pages to the VIGOR standard:
    - Show a picture of each luminaire the page recommends, next to that luminaire's name and its row or section, linked to its product page. Use the existing product photos in `images/products/` and the lead-page photos.
    - Where the page describes zones or uses (for example processing, washdown and cold storage on the food page; aisles, support space and perimeter on the data center page), put the fixture for each zone beside that zone.
    - Do the same on `applications/index.html`, so each application card shows a fixture as well as, or in place of, the place photo.
    - Use only photos of the actual XtraLight product named. Never use one product's photo for another, and never use a stock or generated image. Two existing files are identical (`vapor-tight-round.jpg` and `vapor-tight-round-food-grade.jpg`); check whether that is correct before relying on it.
    - Keep it restrained: one clear picture per fixture, consistent size and background, no galleries or carousels. XtraLight asked for more pictures but not a large number.
    - Write alt text that names the product and what is visible.
    - Where a recommended fixture has no usable photo, leave the slot out and list it in your report as a photo XtraLight needs to supply.

## Leave alone, and list in your report

- **Rep finder data.** Only California and Nevada have reps. Do not make up reps.
- **Hazardous location standard** on the hazardous location pages, and every other question marked for engineering in the README.
- **Where the spec sheets, IES and Revit files are hosted.** All of them link to the current site's upload folders. Do not move files. It is a decision for XtraLight and the vendor.
- **Web addresses ending in ".html".** The vendor's platform decides this.
- **Tagline mark.** The footer uses ® and the style guide prints ™.

## What to hand back

1. The updated code package and generators, with the README updated: what changed, what is left, and any new open questions numbered to continue the existing lists.
2. The checked redirect map.
3. A report with three sections matching the three parts above. For part 1, pass or fail for each item with the count or evidence, and what you fixed. For item 11, each fact you added per product with the spec sheet revision it came from, and separately every field the sheet did not state. For part 3, which fixture pictures went where and which are missing. Close with anything you could not do and why, and anything you were unsure about and how you decided. If a change would have needed a product fact you could not find on a spec sheet, say which one and leave the page as it was.
