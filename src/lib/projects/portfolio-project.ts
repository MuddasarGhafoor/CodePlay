import { Project } from "..";

export const portfolioProject: Project = {
  id: "portfolio-project",
  slug: "portfolio-project",
  title: "Portfolio Project",

  shortDescription:
    "A ready-to-use developer portfolio where one file holds all the content, so making it yours means editing text, not code.",

  heroImage: "/projects/portfolio-project/projects-page.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "JSON",
    "React Icons",
    "Vercel",
  ],

  date: "2026-12-08",
  category: "Portfolio",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://portfolio-project-nu-sage.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Portfolio-Project",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Portfolio Project" },
        { type: "text", value: " is a ready-to-use portfolio for developers and designers. It comes with a home page, an about page, projects you can filter, a case study for each one and a contact page." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "All the text lives in one JSON file, and every page is generated from it when the site is built, so there's no database and nothing to set up. Alex Morgan and the rest of the content are made up, ready to be replaced." }],
    },
  ],

  metrics: [
    { label: "Pages", value: "10" },
    { label: "Content file", value: "1" },
    { label: "Case studies", value: "6" },
    { label: "Themes", value: "2" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "A portfolio goes out of date quickly when every change means digging through code. This one had to be easy to keep current." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Editing" }, { type: "text", value: " should mean changing text, not components." }],
        [{ type: "bold", value: "Mistakes" }, { type: "text", value: " in the content should be caught before they go live." }],
        [{ type: "bold", value: "The result" }, { type: "text", value: " should still look finished and load fast." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "One file holds the content, and the site builds itself from it." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "One content file:" }, { type: "text", value: " text, projects, services and links are all in the same place." }],
        [{ type: "bold", value: "Checked while building:" }, { type: "text", value: " a missing or misspelled field stops the build and names the problem." }],
        [{ type: "bold", value: "Ready-made pages:" }, { type: "text", value: " all 10 are generated ahead of time, so there's no server or database to wait for." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "Alex Morgan, the projects, client quotes and numbers are made-up examples." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-file-pen", title: "One-file content", description: "Edit one JSON file to change the text, projects, services and links." },
    { icon: "fa-solid fa-filter", title: "Project filter", description: "Pick a category to narrow the projects, with a count on every button." },
    { icon: "fa-solid fa-folder-open", title: "Case study pages", description: "Every project gets its own page with the challenge, solution, results and a gallery." },
    { icon: "fa-solid fa-circle-half-stroke", title: "Light and dark themes", description: "Follows the system setting until you pick one, then remembers it." },
    { icon: "fa-solid fa-wand-magic-sparkles", title: "Motion without scripts", description: "Sections fade in as you scroll using only CSS, and stay still for visitors who prefer less motion." },
    { icon: "fa-solid fa-circle-question", title: "Built-in FAQ", description: "Common questions open and close on the contact page, even without JavaScript." },
    { icon: "fa-solid fa-circle-play", title: "Video on demand", description: "A case study can include a YouTube video that loads only when someone presses play." },
  ],

  gallery: [
    { src: "/projects/portfolio-project/home.webp", caption: "Home page" },
    { src: "/projects/portfolio-project/home-light.webp", caption: "Home page, light theme" },
    { src: "/projects/portfolio-project/featured-projects.webp", caption: "Featured projects" },
    { src: "/projects/portfolio-project/services.webp", caption: "Services" },
    { src: "/projects/portfolio-project/projects-page.webp", caption: "Projects page" },
    { src: "/projects/portfolio-project/category-filter.webp", caption: "Category filter" },
    { src: "/projects/portfolio-project/case-study.webp", caption: "A case study" },
    { src: "/projects/portfolio-project/challenge-solution.webp", caption: "Challenge and solution" },
    { src: "/projects/portfolio-project/case-study-gallery.webp", caption: "Case study gallery" },
    { src: "/projects/portfolio-project/about.webp", caption: "About page" },
    { src: "/projects/portfolio-project/timeline.webp", caption: "Experience and education" },
    { src: "/projects/portfolio-project/contact.webp", caption: "Contact page" },
    { src: "/projects/portfolio-project/faq.webp", caption: "FAQ" },
    { src: "/projects/portfolio-project/demo-notice.webp", caption: "Demo notice" },
    { src: "/projects/portfolio-project/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
