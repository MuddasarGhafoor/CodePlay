import { Project } from "..";

export const havePortfolio: Project = {
  id: "have-portfolio",
  slug: "have-portfolio",
  title: "Have Portfolio",

  shortDescription:
    "A dark portfolio set on a drifting starfield, with a filterable project gallery and a blog written in Markdown.",

  heroImage: "/projects/have-portfolio/home.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "CSS",
    "Markdown",
    "Ionicons",
    "Vercel",
  ],

  date: "2025-07-21",
  category: "Portfolio",
  role: "Frontend",
  status: "completed",

  liveUrl: "https://have-portfolio.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Have-Portfolio",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Have Portfolio" },
        { type: "text", value: " is a personal portfolio with a home page, an about page, a project gallery, a blog and a contact page. Its dark cards and yellow accents sit on a night sky of a thousand slowly drifting stars." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "It was built to practise Next.js and TypeScript. The stars are drawn with CSS alone, and the blog posts are Markdown files. The work history, projects, articles and contact details are placeholders." }],
    },
  ],

  metrics: [
    { label: "Pages", value: "14" },
    { label: "Blog posts", value: "9" },
    { label: "Stars", value: "1,000" },
    { label: "CSS frameworks", value: "0" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "The goal was to learn Next.js and TypeScript on something real: a complete site with several kinds of pages." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Different pages:" }, { type: "text", value: " a gallery, a blog and a form each work in their own way." }],
        [{ type: "bold", value: "Easy upkeep:" }, { type: "text", value: " a new post or project shouldn't need a new page." }],
        [{ type: "bold", value: "A lively background" }, { type: "text", value: " that doesn't slow the site down." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "The content is kept apart from the pages, and the browser is given very little to do." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Posts as files:" }, { type: "text", value: " each article is written in Markdown and turned into its own page when the site is built." }],
        [{ type: "bold", value: "One typed data file:" }, { type: "text", value: " TypeScript checks the profile, projects and post list, so a missing field shows up right away." }],
        [{ type: "bold", value: "Stars without scripts:" }, { type: "text", value: " three layers of stars are drawn and moved by CSS alone." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "The work history, projects, articles and contact details are placeholders." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-star", title: "Drifting starfield", description: "A thousand stars in three layers drift slowly behind every page, drawn with CSS alone." },
    { icon: "fa-solid fa-file-lines", title: "Markdown blog", description: "Posts are written in Markdown, and each gets its own ready-made page, title and description." },
    { icon: "fa-solid fa-window-maximize", title: "Project popups", description: "Click a project for its description and links; close it with Esc or a click outside." },
    { icon: "fa-solid fa-filter", title: "Automatic filters", description: "The category buttons are made from the projects themselves, so they always match." },
  ],

  gallery: [
    { src: "/projects/have-portfolio/home.webp", caption: "Home page" },
    { src: "/projects/have-portfolio/about.webp", caption: "About page" },
    { src: "/projects/have-portfolio/skills.webp", caption: "Skills and services" },
    { src: "/projects/have-portfolio/portfolio-page.webp", caption: "Portfolio page" },
    { src: "/projects/have-portfolio/category-filter.webp", caption: "Category filter" },
    { src: "/projects/have-portfolio/project-popup.webp", caption: "Project popup" },
    { src: "/projects/have-portfolio/blog.webp", caption: "Blog" },
    { src: "/projects/have-portfolio/blog-post.webp", caption: "A Markdown article" },
    { src: "/projects/have-portfolio/contact.webp", caption: "Contact page" },
    { src: "/projects/have-portfolio/contact-form.webp", caption: "Demo contact form" },
    { src: "/projects/have-portfolio/demo-notice.webp", caption: "Demo notice" },
    { src: "/projects/have-portfolio/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
