<div align="center">

<img src="docs/logo.png" alt="CodePlay logo" width="96" />

# CodePlay

A showcase of my major projects. Each one has its own case study with the challenge, my approach, key features, a few real numbers and a screenshot gallery. The whole list can be searched, filtered by category or technology, and shared as a link.

[![Live Demo](https://img.shields.io/badge/Live_Demo-codeplay--steel.vercel.app-8a2be2?style=for-the-badge&logo=vercel&logoColor=white)](https://codeplay-steel.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-hand--written-663399?logo=css&logoColor=white)
![Simple Icons](https://img.shields.io/badge/Simple_Icons-tech_logos-111111?logo=simpleicons&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-8a2be2)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="CodePlay home page in the dark theme" width="100%" />
</p>

| Projects | Project page |
| :---: | :---: |
| ![Projects page with search, filters and project cards](docs/screenshots/projects.png) | ![DSA Visuals case study with its tech stack, metrics and cover](docs/screenshots/project-page.png) |
| **Filters** | **Screenshot viewer** |
| ![Projects filtered to Portfolio and Next.js](docs/screenshots/filters.png) | ![A PYDP screenshot open full size in the viewer](docs/screenshots/screenshot-viewer.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [More screenshots](#more-screenshots)
- [Adding a project](#adding-a-project)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [License](#license)

## About

A link on a CV says little about what a project does or how it was built. **CodePlay** gives each of my major projects a full page: the problem it solves, how I approached it, its key features, a few headline numbers and a gallery of screenshots. Every project is one typed data file, so adding the next one never means building a new page.

## Features

| Page | What it shows |
| --- | --- |
| **Home** (`/`) | The CODEPLAY wordmark with a typing line, buttons to the projects, MiniWeb and my portfolio, and social links |
| **Projects** (`/projects`) | Every project as a card with its cover, category, year, short description and tech logos. Search, category and tech filters, and sorting by newest, oldest or title |
| **Project page** (`/projects/<slug>`) | Overview, tech stack, headline numbers, cover image or demo video · role, year, category and status · the challenge and my approach · key features · screenshot gallery · links to the previous and next project |

### Highlights

- **Search and filters**: search by name, description, category or technology, filter by category or tech, and sort by date or title. Each option shows how many projects match, and <kbd>/</kbd> jumps to the search box.
- **Shareable links**: search, filters and sort live in the address bar (`?q=`, `?category=`, `?tech=`, `?sort=`), so a filtered list can be bookmarked or shared.
- **Tech logos**: over 100 technologies are matched to their logo from Simple Icons, with a plain code icon for anything else. Names match loosely, so `Next.js` and `NextJS` both work.
- **Screenshot viewer**: opens any screenshot full size with its caption. Move with the arrow keys or a swipe, and close with <kbd>Esc</kbd> or a click outside.
- **Floating buttons**: Live demo and Source code stay in reach and fold into a stack as you scroll.
- **Demo-video covers**: a cover can be an image, an MP4 or a YouTube or Vimeo video. Videos stay still for visitors who prefer reduced motion.
- **Light and dark themes**: follows the system setting until the visitor picks one, remembers the choice and never flashes the wrong theme.
- **Share previews**: every project page has its own title, description and cover image for link previews.
- **Keyboard friendly**: the dropdowns work with the arrow keys, <kbd>Enter</kbd>, <kbd>Esc</kbd> and type-ahead, and the menu closes with <kbd>Esc</kbd>.
- **Small touches**: a scroll progress bar, a back-to-top button, and new pages that open at the top while Back keeps your place.

## Adding a project

Every project is one file in [`src/lib/projects/`](src/lib/projects). To add one:

1. Put its screenshots in `public/projects/<slug>/`. WebP keeps them small.
2. Create `src/lib/projects/<slug>.ts` that exports a `Project`. Copying an existing file is the quickest start.
3. Import it in [`src/lib/index.ts`](src/lib/index.ts) and add it to `allProjects`.

The card, the project page, the category and tech filters and their counts are all built from that data. The list is sorted by `date`, newest first, so the order never needs to be set by hand.

| Field | What it does |
| --- | --- |
| `slug`, `title`, `shortDescription` | The page address (`/projects/<slug>`), and the card's title and text |
| `heroImage` | The cover on the card and the page, also used for link previews |
| `date` | `YYYY-MM-DD`. Sets the year shown and the sort order |
| `category` | The filter it appears under. A new name adds a new category |
| `techStack` | Technologies, shown with their logos |
| `overview`, `problem`, `solution` | The intro, "The challenge" and "My approach", as paragraphs, lists, links and callouts |
| `metrics` | Headline numbers. Four fit in a row |
| `features` | Feature cards, each with a [Font Awesome](https://fontawesome.com/icons) icon |
| `gallery` | Screenshots with captions. Set `galleryShape: "tall"` for phone screenshots |
| `demoVideo` | Optional MP4 or YouTube or Vimeo link that plays in the cover |
| `role`, `status`, `liveUrl`, `githubUrl` | The facts bar and the floating buttons |
| `sections` | Optional "How it works" walkthrough, one row per screen |

To give a new technology its logo, add it to [`src/lib/tech-icons.ts`](src/lib/tech-icons.ts).

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) App Router, with every project page generated at build time |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) in strict mode |
| Styling | Hand-written CSS in [`src/styles/`](src/styles) and the system font stack |
| Icons | [Simple Icons](https://simpleicons.org) for tech logos, [Font Awesome](https://fontawesome.com) for interface icons |
| Images | `next/image`, which resizes the WebP screenshots for each screen |
| Hosting | [Vercel](https://vercel.com) |

Only four runtime dependencies: `next`, `react`, `react-dom` and `simple-icons`. No CSS framework, UI kit or state library.

## Project structure

```text
src/
├── app/                  # Routes, metadata and the favicon
│   ├── page.tsx          # Home
│   └── projects/
│       ├── page.tsx      # Projects list
│       └── [slug]/       # One page per project
├── components/           # Project browser, dropdowns, screenshot viewer, cover media, navbar, theme toggle
├── lib/
│   ├── index.ts          # Project types, the project list, sorting, categories and tech
│   ├── projects/         # One file per project
│   ├── tech-icons.ts     # Technology names matched to Simple Icons logos
│   └── theme.ts          # Light and dark theme
└── styles/               # Plain CSS for each part of the site
public/projects/          # Screenshots for each project, as WebP
docs/                     # Logo and images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.9 or later
- [pnpm](https://pnpm.io)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/CodePlay.git
cd CodePlay
pnpm install
```

### 2. Run the site

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Check the code with ESLint |

## Deployment

The live version runs on [Vercel](https://vercel.com) at [codeplay-steel.vercel.app](https://codeplay-steel.vercel.app/).

1. Import the repository into [Vercel](https://vercel.com/new).
2. Keep the detected Next.js settings. No environment variables are needed.
3. Deploy.

If you deploy to a different address, change `metadataBase` in [`src/app/layout.tsx`](src/app/layout.tsx) so link previews point there.

## Roadmap

- [ ] A "How it works" walkthrough for each project
- [ ] More projects as they're finished

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

The content is **not** covered by the license: the project write-ups in `src/lib/projects/`, the screenshots in `public/projects/` and `docs/screenshots/`, and my name and links. They are © Muddasar Ali Ghafoor, all rights reserved. If you build on this code, please replace them with your own.

The favicon and logo are the 😎 emoji from [Twemoji](https://github.com/twitter/twemoji), © Twitter, Inc and other contributors, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://codeplay-steel.vercel.app/)

</div>
