# Mrudula — Portfolio

Personal portfolio for Pedamallu Sai Mrudula.

The current site is a scrapbook/workbench-style React portfolio focused on real project evidence, published research, open-source contributions, writing, and active builds. It intentionally avoids a generic project-card layout.

## What is on the site

- selected technical projects with evidence and limitations
- published research and metrics
- open-source contributions with direct PR links
- current work and experiments
- writing and published pieces
- movable scraps, sticky notes, doodles, and lightweight interactions
- recruiter-friendly profile and resume links

## Current featured work

- MoCap Studio — local-first dual-camera markerless gait research
- CyberBio — adversarial robustness for materials sequence models
- Archis — intent-preserving architecture workspace
- Wild Realm — mobile-first real-world exploration platform (documented v1.2.8)

## Stack

- React
- Vite
- CSS
- Framer Motion
- GitHub Pages

The deployed site does not depend on a runtime GitHub ingestion service. Project content is curated directly in the portfolio so stale repository metadata or random repository images cannot silently change the site.

## Structure

```text
src/
  components/lab/   scrapbook/workbench UI
  data/lab.js       curated portfolio content
  styles/lab.css    visual system and responsive layout

public/
  diagrams/         small set of local portfolio visuals
  profile.html      lightweight profile/publications view
  resume.pdf        downloadable resume
```

## Run locally

```bash
npm install
npm run dev:client
```

Production build:

```bash
npm run build
npm run preview
```

## Deployment

GitHub Pages deploys from `main` through `.github/workflows/deploy.yml`.

## Notes

The portfolio is deliberately evidence-first. Project states, metrics, limitations, and links should be updated when the underlying work changes rather than padded with placeholder screenshots or decorative generated imagery.

## Searchable research and recruiter pages

The original interactive homepage remains intact. Two additional, self-contained static HTML pages are copied by Vite from `public/` into the built site:

- `/research.html`: peer-reviewed publications with DOI records, author-role labels, and a separate accepted-but-unpublished section
- `/work-with-me.html`: quick recruiter overview, evidence links, resume PDF, and contact details

Both are linked from the site header, profile and footer and included in `public/sitemap.xml`. The public Archis case study is available at `/projects/archis/`; the interactive homepage remains the main project index.

For verification and search performance, see [SEARCH_VISIBILITY.md](SEARCH_VISIBILITY.md). This change does not add analytics tracking or claim access to personal Google Search Console data.

## Interaction inspiration

The original CSS skill-keyboard index is inspired by [Naresh Khatri’s interactive 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio) and the explicit skills/evidence structure of [developerFolio](https://github.com/saadpasta/developerFolio). It uses native buttons, a collapsible drawer, original local styling and curated evidence links. No template code, 3D assets, tracking, realtime service or new dependency was imported.

The desk exhibits extend those ideas with original interactive schematic diagrams for Archis and MoCap, a selectable publication shelf, hidden notebook and milestone timeline. The diagrams are educational illustrations, not live project simulations or measured gait data. Sai’s suggested site (https://sai.runs-on.dev/) could not be inspected; no visual claims or code reuse are attributed to it.
