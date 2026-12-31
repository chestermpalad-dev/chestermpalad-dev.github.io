# Chester Mikhail Palad · Full-stack developer

[Portfolio](https://chestermpalad-dev.vercel.app/) · [Résumé](https://chestermpalad-dev.vercel.app/resume.html) · [Tech stack](https://chestermpalad-dev.vercel.app/#stack) · [Certificates](https://chestermpalad-dev.vercel.app/#certifications)

I’m a graduating BS Information Technology student at CSTC Sariaya. I build web applications with React, Node.js and Python. As a full-stack developer on TheSync, our CSTC capstone (August–November 2026), I built a workflow that turns recorded feedback into a revision checklist for students and panelists.

## How I use AI

I use Claude Code, OpenAI Codex, GitHub Copilot and ChatGPT for coding and debugging. I use n8n for automation, the OpenAI API for app features and ElevenLabs for voiceovers. I’m studying system design and application security, so I pay particular attention to data access when I review and test changes.

## Full-stack projects

| Live application | What I built | Core technologies |
| --- | --- | --- |
| [TheSync](https://thesyncsystem.online/) | A research defense workflow with transcription, revision suggestions and panel verification | Node.js, MySQL, Python, FastAPI, AssemblyAI |
| [Bilynzo](https://bilynzo.vercel.app/) | A marketplace with seller dashboards and stock checks at checkout | Next.js, TypeScript, NextAuth.js, libSQL, Zod |
| [ResolveNest](https://resolvenest-chestermpalad.vercel.app/) | A support inbox with ticket assignment, team notes and editable AI drafts | Node.js, REST APIs, PostgreSQL |
| [RiChes](https://riches.chesterpalad-dev.workers.dev/) | Personal budgets and goals alongside a shared calendar with conflict detection | React, TypeScript, Cloudflare Workers, Cloudflare D1 |
| [Veylnook](https://veylnook.vercel.app/) | A searchable library with private bookmarks and per-user duplicate checks | React, Tailwind CSS, Supabase Auth, PostgreSQL |

[Open the project gallery](https://chestermpalad-dev.vercel.app/#full-stack) for desktop and mobile previews, system architecture and technical decisions.

## Run the portfolio locally

Open `index.html` in a browser or serve this directory with VS Code Live Server. The portfolio uses HTML, CSS and JavaScript and has no build step. The five applications above run separately. This repository contains their case studies and previews.

## Frontend development prototypes

Each prototype has 15 linked HTML pages, including a landing page, login, registration and a sample account. The fields display fictional details. Buttons link to prewritten pages. These sites use only HTML and CSS. They never collect credentials, create accounts, take payments, submit orders or reserve appointments.

| Prototype | Folder | Screens to explore |
| --- | --- | --- |
| Pala Pizza | `prototypes/pala/` | Menu, pizza options, cart, checkout and order tracking |
| Isla Amihan | `prototypes/isla/` | Villas, island guide, stay dates, reservation review and sample stays |
| Hubog | `prototypes/hubog/` | Furniture collection, dimensions, shopping bag, checkout and delivery |
| Kanto Barber Club | `prototypes/kanto/` | Services, visit calendar, appointment review and sample schedule |

To edit a website, open its folder and start with `index.html` and `site.css`. The four sites share `prototypes/base.css`, fonts in `assets/fonts/` and cover photography in `assets/concepts/`. Keep those relative paths intact. Portfolio cards and page selectors are in `concepts.js`. Their styles are in `concepts.css`.

## Maintaining the site

| File | What to edit |
| --- | --- |
| `index.html` | Introduction, AI workflow, experience, education, navigation and contact links |
| `portfolio-v4.js` | Project order, case studies, project links, tabs and certificate records. The technologies for each project appear in its Full details view. The first project is featured and linked from the capstone entry. |
| `script.js` | Seven technology groups, logo paths, theme, audio and contact settings |
| `styles.css` | Typography, responsive layouts, theme colors, project cards and skill groups |
| `resume.html` | Résumé content and A4 print styles. After edits, choose **Print** and save as A4 without browser headers or footers. Replace `Chester_Mikhail_Palad_Resume.pdf` to refresh the download. |
| `lanyard.js` and `motion.js` | ID card interaction, intro animation and portrait effects |

The contact form opens a draft in the visitor’s email app by default. Keep secret keys out of the browser code.

### Previews and certificates

Project previews use `assets/<file>Web.png` and `assets/<file>Mobile.png`. Match the case of the project’s `file` field. Use a 16:10 desktop screenshot and a portrait phone screenshot. Check both in the zoom viewer. TheSync’s desktop preview and the ResolveNest previews are illustrative mockups.

The gallery groups six freeCodeCamp credentials, twenty HackerRank credentials and four event certificates. It shows one entry per credential. Each record links to a full scan in `assets/certificates/<folder>/<slug>.png` and a thumbnail in `assets/thumbs/<slug>.webp`. Check scans and contact information before publishing.

### Navigation

Direct links use `#projects`, `#full-stack`, `#web-design`, `#stack` and `#certifications`. Arrow keys move between tabs. Escape closes a dialog. The site honors reduced-motion preferences.


### Portfolio icons

The transparent images in `assets/logos/stack` are based on supplied graphics. The Codex, GitHub Copilot and n8n SVGs come from [LobeHub Icons](https://github.com/lobehub/lobe-icons) under the included [MIT license](assets/logos/stack/LobeHub-LICENSE.txt). The names and marks belong to their respective owners.
