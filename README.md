# Chester Mikhail Palad | Developer portfolio

This folder is a self-contained static website. Extract the ZIP before opening `index.html`. Use any current browser. There is no npm install, build, database or server requirement.

## Before publishing on GitHub Pages

1. Keep a copy of your current site. Review the personal information and résumé. Publishing the folder will also make all certificate scans, signatures and QR codes visible to visitors.
2. TheSync’s mobile preview uses the supplied screenshot. The other five full-stack previews are illustrative mockups. Replace them with your own latest screenshots if you want to show the exact interfaces.
3. Copy the contents of this folder into the publishing directory of your GitHub Pages repository. Keep `index.html`, `resume.html`, all five JavaScript files, both CSS files and the complete `assets` and `prototypes` folders together. Preserve the case of filenames and any unrelated repository files, including a custom domain configuration if present.
4. Review the published page on desktop and mobile. The résumé opens as HTML with a Print or save PDF button.

## Update project screenshots

Replace these files directly. The cards, detailed previews and zoom viewer use the same images.

| Project | Desktop | Mobile |
| --- | --- | --- |
| TheSync | `assets/TheSyncWeb.png` | `assets/TheSyncMobile.png` |
| LinkVault | `assets/LinkVaultWeb.png` | `assets/LinkVaultMobile.png` |
| ResolveNest AI | `assets/ResolveNestWeb.png` | `assets/ResolveNestMobile.png` |

A landscape 1440 × 900 desktop capture and a portrait 412 × 888 phone capture, or larger images with similar proportions, work well. The phone frame fits the supplied 742 × 1599 screenshot. The desktop card fills a 16:10 frame. The enlarged view shows the complete image. Use screens with demo data or redact personal information before publishing.

## Project folders

**Full-Stack Development** includes TheSync, LinkVault and ResolveNest AI. Edit the `projects` array in `portfolio-v4.js`. Project links and technology lists appear in Full details.

**Web Design & Front-End** contains four fictional websites with generated photography. Go to **Projects → Web Design & Front-End → Full details → Open website**. The preview lets visitors switch between desktop and mobile layouts and jump to a sample screen. Select **Open selected page** to browse from that screen.

Each prototype has 15 linked HTML pages, including a landing page, login, registration and a sample account. The fields display fictional details. Buttons link to prewritten pages. These sites use only HTML and CSS. They never collect credentials, create accounts, take payments, submit orders or reserve appointments.

| Prototype | Folder | Screens to explore |
| --- | --- | --- |
| Pala Pizza | `prototypes/pala/` | Menu, pizza options, cart, checkout and order tracking |
| Isla Amihan | `prototypes/isla/` | Villas, island guide, stay dates, reservation review and sample stays |
| Hubog | `prototypes/hubog/` | Furniture collection, dimensions, shopping bag, checkout and delivery |
| Kanto Barber Club | `prototypes/kanto/` | Services, visit calendar, appointment review and sample schedule |

To edit a website, open its folder and start with `index.html` and `site.css`. The four sites share `prototypes/base.css`, fonts in `assets/fonts/` and cover photography in `assets/concepts/`. Keep those relative paths intact. Portfolio cards and page selectors are in `concepts.js`. Their styles are in `concepts.css`.

## Edit content

- `index.html` holds the introduction, professional experience, navigation, profile links and contact section.
- `resume.html` is a print-friendly résumé assembled from the supplied project, education and certificate details.
- `portfolio-v4.js` contains the folder navigation, three full-stack case studies, technology groups and certificate records. To add a credential, use a matching record in the appropriate folder as a template. Keep the full PNG in `assets/certificates/<folder>/<slug>.png` and its thumbnail in `assets/thumbs/<slug>.webp`. For duplicates, add `-copy-2` before the extension and set the copy count on the record.
- `script.js` holds the tool list, icon paths, theme, navigation, optional audio and email logic. The form opens a prefilled email in the visitor's mail application. To accept submissions through a service, set `CONFIG.contactEndpoint` to a public HTTPS form endpoint that accepts form data. Keep private credentials out of browser code.
- `lanyard.js` controls the front and back of the ID, its drag physics and strap. `motion.js` contains the glass impact and portrait storm. The ID supports click, drag, keyboard arrows and Escape. The portrait supports hover, click, touch and keyboard activation. System reduced-motion preferences skip the intro and automatic storm.
- `styles.css` contains responsive layouts, dark and light themes, type and the ID materials. Local font licenses are in `assets/fonts`.

## Certificate gallery

All 28 supplied scans are visible individually. HackerRank has 19 entries, freeCodeCamp has 5 and seminars and events has 4. Repeated copies carry a Duplicate label. Titles follow the printed certificates. Four other events without scans remain listed under Other events attended.

## Navigation

Direct links to the portfolio tabs end with `#projects`, `#stack` or `#certifications`. Use `#full-stack` and `#web-design` to open specific project folders. Arrow keys switch tabs and Escape closes a dialog.
