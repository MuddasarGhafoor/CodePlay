import { Project } from "..";

export const codeplay: Project = {
  id: "codeplay",
  slug: "codeplay",
  title: "CodePlay",

  shortDescription:
    "The site you're on: my major projects in one place, each with a case study, screenshots and the tech behind it.",

  heroImage: "/projects/codeplay/projects-page.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "CSS",
    "Simple Icons",
    "Font Awesome",
    "Vercel",
  ],

  date: "2025-12-31",
  category: "Portfolio",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://codeplay-steel.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/CodePlay",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "CodePlay" },
        { type: "text", value: " is the site you're on: a home for my major projects. Each one has its own page with the challenge, the approach, key features and a gallery of screenshots." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Projects can be searched, filtered by category or technology and sorted, and the filters live in the address bar, so a filtered list can be shared as a link." }],
    },
  ],

  metrics: [
    { label: "Files to add a project", value: "1" },
    { label: "Page types", value: "3" },
    { label: "Runtime packages", value: "4" },
    { label: "CSS frameworks", value: "0" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "A link on a CV says little about what a project does or how it was built." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Every project is different:" }, { type: "text", value: " apps, sites and tools each need room for their own story." }],
        [{ type: "bold", value: "Scattered facts:" }, { type: "text", value: " details and screenshots end up spread across repos and READMEs." }],
        [{ type: "bold", value: "Visitors" }, { type: "text", value: " should find the right project in seconds." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Every project is one typed file, and the site builds a full page from it." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "One file per project:" }, { type: "text", value: " text, numbers, features and screenshots in one place, checked by TypeScript." }],
        [{ type: "bold", value: "Built ahead of time:" }, { type: "text", value: " every page is ready before anyone visits, with images resized automatically." }],
        [{ type: "bold", value: "Easy to find:" }, { type: "text", value: " search, plus category and tech filters that live in the address bar." }],
      ],
    },
  ],

  features: [
    { icon: "fa-solid fa-magnifying-glass", title: "Search and filters", description: "Find projects by name, category or technology, sorted by date or title." },
    { icon: "fa-solid fa-link", title: "Shareable filters", description: "The address bar keeps the filters, so a link opens the same list." },
    { icon: "fa-solid fa-expand", title: "Screenshot viewer", description: "Open any screenshot full size, move with the arrow keys or a swipe, and close with Esc." },
    { icon: "fa-solid fa-share-nodes", title: "Share previews", description: "Each project's cover shows up when its link is shared." },
    { icon: "fa-solid fa-circle-half-stroke", title: "Light and dark themes", description: "Follows the system until you choose, with no flash of the wrong theme." },
    { icon: "fa-solid fa-icons", title: "Tech logos", description: "Over 100 technologies are shown with their own logo." },
    { icon: "fa-solid fa-layer-group", title: "Floating buttons", description: "Live demo and Source code fold into a stack as you scroll." },
    { icon: "fa-solid fa-keyboard", title: "Keyboard friendly", description: "Press / to search. Menus work with the arrow keys, Enter and Esc." },
  ],

  gallery: [
    { src: "/projects/codeplay/home.webp", caption: "Home page" },
    { src: "/projects/codeplay/projects-page.webp", caption: "Projects page" },
    { src: "/projects/codeplay/filters.webp", caption: "Category and tech filters" },
    { src: "/projects/codeplay/search.webp", caption: "Search" },
    { src: "/projects/codeplay/tech-menu.webp", caption: "Tech menu" },
    { src: "/projects/codeplay/light-theme.webp", caption: "Light theme" },
    { src: "/projects/codeplay/project-page.webp", caption: "A project page" },
    { src: "/projects/codeplay/challenge-approach.webp", caption: "Challenge and approach" },
    { src: "/projects/codeplay/key-features.webp", caption: "Key features" },
    { src: "/projects/codeplay/screenshot-viewer.webp", caption: "Screenshot viewer" },
    { src: "/projects/codeplay/menu.webp", caption: "Menu and floating buttons" },
    { src: "/projects/codeplay/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
