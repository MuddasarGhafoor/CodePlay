import { Project } from "..";

export const meerPortfolio: Project = {
  id: "meer-portfolio",
  slug: "meer-portfolio",
  title: "Meer Portfolio",

  shortDescription:
    "My first personal portfolio, with frosted-glass panels over a blurred photo and a sidebar on each side.",

  heroImage: "/projects/meer-portfolio/home.webp",

  techStack: [
    "Next.js",
    "React",
    "JavaScript",
    "TypeScript",
    "CSS",
    "Font Awesome",
    "Devicon",
    "Vercel",
  ],

  date: "2024-12-31",
  category: "Portfolio",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://meer-glassy-portfolio.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Meer-Portfolio",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Meer Portfolio" },
        { type: "text", value: " was my first personal portfolio website. A newer design has since replaced it, and it stays online as a showcase of its frosted-glass look." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Navigation sits in a glass sidebar on the left, social links on the right, and the pages open in between: home, about, skills, work and contact. Everything is styled by hand, without a UI library." }],
    },
  ],

  metrics: [
    { label: "Pages", value: "5" },
    { label: "UI libraries", value: "0" },
    { label: "Breakpoints", value: "3" },
    { label: "Lines of CSS", value: "1.3k" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "I wanted a first portfolio that looked like my own design instead of a template, stayed easy to read on top of a photo, and worked as well on a phone as on a desktop." }],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "The whole site is built around one idea: frosted glass over a blurred photo." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Two sidebars" }, { type: "text", value: " hold navigation and social links, and become top and bottom bars on phones." }],
        [{ type: "bold", value: "Dark, blurred panels" }, { type: "text", value: " keep the text clear whatever is behind them." }],
        [{ type: "bold", value: "One data file" }, { type: "text", value: " holds the skills, services and projects, so the pages update themselves." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "The live site is a demo: its projects, links and details are placeholders." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-layer-group", title: "Glass design", description: "Frosted panels over a blurred photo, written in plain CSS." },
    { icon: "fa-solid fa-table-columns", title: "Twin sidebars", description: "Navigation on the left with the current page highlighted, social links on the right." },
    { icon: "fa-solid fa-mobile-screen", title: "Responsive design", description: "The sidebars become top and bottom bars on phones." },
    { icon: "fa-solid fa-shapes", title: "Skills by category", description: "33 skills in six groups, each with its own icon." },
    { icon: "fa-solid fa-timeline", title: "Experience timeline", description: "Work and education on a timeline, with years of experience counted automatically." },
  ],

  gallery: [
    { src: "/projects/meer-portfolio/home.webp", caption: "Home page" },
    { src: "/projects/meer-portfolio/about.webp", caption: "About page" },
    { src: "/projects/meer-portfolio/services.webp", caption: "Services" },
    { src: "/projects/meer-portfolio/skills.webp", caption: "Skills by category" },
    { src: "/projects/meer-portfolio/projects.webp", caption: "Projects page" },
    { src: "/projects/meer-portfolio/contact.webp", caption: "Contact form" },
    { src: "/projects/meer-portfolio/contact-message.webp", caption: "Contact form's demo message" },
    { src: "/projects/meer-portfolio/project-notice.webp", caption: "Project notice" },
    { src: "/projects/meer-portfolio/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
