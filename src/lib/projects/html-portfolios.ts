import { Project } from "..";

export const htmlPortfolios: Project = {
  id: "html-portfolios",
  slug: "html-portfolios",
  title: "HTML Portfolios",

  shortDescription:
    "Two portfolio sites in plain HTML, CSS and JavaScript, with seven colour themes you can switch live and share as a link.",

  heroImage: "/projects/html-portfolios/home.webp",

  techStack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Typed.js",
    "GitHub Pages",
  ],

  date: "2025-06-30",
  category: "Portfolio",
  role: "Frontend",
  status: "completed",

  liveUrl: "https://muddasarghafoor.github.io/HTML-Portfolios/",
  githubUrl: "https://github.com/MuddasarGhafoor/HTML-Portfolios",

  overview: [
    { type: "paragraph", content: [{ type: "bold", value: "HTML Portfolios" }, { type: "text", value: " holds two portfolio sites, Meer and Lisa, built while learning web development. Both use plain HTML, CSS and JavaScript, with no framework and nothing to build." }] },
    { type: "paragraph", content: [{ type: "text", value: "They first existed as several copies that differed only in colour. Each site is now a single folder, and its old copies live on as themes you can switch from a palette button." }] },
  ],

  metrics: [
    { label: "Portfolios", value: "2" },
    { label: "Colour themes", value: "7" },
    { label: "Frameworks", value: "0" },
    { label: "Build steps", value: "0" },
  ],

  problem: [
    { type: "paragraph", content: [{ type: "text", value: "The same two sites existed as several copies, each with its own colours." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Repeated work:" }, { type: "text", value: " every fix had to be made in each copy." }],
        [{ type: "bold", value: "No overview:" }, { type: "text", value: " there was no single place to see them all." }],
        [{ type: "bold", value: "The look had to stay:" }, { type: "text", value: " merging them couldn't change any version." }],
      ],
    },
  ],

  solution: [
    { type: "paragraph", content: [{ type: "text", value: "One folder for each site, with the colours kept apart from the layout." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Colours as variables:" }, { type: "text", value: " each theme is one block of CSS." }],
        [{ type: "bold", value: "One shared picker:" }, { type: "text", value: " both sites use the same palette button." }],
        [{ type: "bold", value: "Checked against the originals:" }, { type: "text", value: " every theme was compared with its old version, element by element." }],
      ],
    },
    { type: "callout", variant: "info", content: [{ type: "text", value: "The contact details, CV links and projects on both sites are placeholders." }] },
  ],

  features: [
    { icon: "fa-solid fa-palette", title: "Live colour themes", description: "Pick a theme and the whole page changes at once, without a reload." },
    { icon: "fa-solid fa-link", title: "Shareable themes", description: "The theme is part of the address, so a link opens the site in that exact look." },
    { icon: "fa-solid fa-bolt", title: "No colour flash", description: "The saved theme is set before the page is drawn." },
    { icon: "fa-solid fa-table-columns", title: "Two layouts", description: "Meer has a sidebar that becomes a bottom bar on phones, and Lisa has a top navbar." },
    { icon: "fa-solid fa-keyboard", title: "Keyboard friendly", description: "The theme picker works with Tab, the arrow keys, Enter and Esc." },
    { icon: "fa-solid fa-house", title: "One landing page", description: "A card for each portfolio, with its themes ready to open." },
  ],

  gallery: [
    { src: "/projects/html-portfolios/home.webp", caption: "Landing page" },
    { src: "/projects/html-portfolios/home-dark.webp", caption: "Landing page, dark theme" },
    { src: "/projects/html-portfolios/theme-picker.webp", caption: "Theme picker" },
    { src: "/projects/html-portfolios/meer-teal.webp", caption: "Meer, Teal" },
    { src: "/projects/html-portfolios/meer-silver.webp", caption: "Meer, Silver" },
    { src: "/projects/html-portfolios/meer-gold.webp", caption: "Meer, Gold" },
    { src: "/projects/html-portfolios/meer-neon.webp", caption: "Meer, Neon" },
    { src: "/projects/html-portfolios/meer-projects.webp", caption: "Meer's project carousel" },
    { src: "/projects/html-portfolios/lisa-amber.webp", caption: "Lisa, Amber" },
    { src: "/projects/html-portfolios/lisa-cream.webp", caption: "Lisa, Cream" },
    { src: "/projects/html-portfolios/lisa-violet.webp", caption: "Lisa, Violet" },
    { src: "/projects/html-portfolios/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
