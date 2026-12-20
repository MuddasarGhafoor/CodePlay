import { Project } from "..";

export const personalPortfolio: Project = {
  id: "personal-portfolio",
  slug: "personal-portfolio",
  title: "Personal Portfolio",

  shortDescription:
    "My own portfolio, with 8 color themes that flow over the page like liquid paint and a contact form that works like a chat.",

  heroImage: "/projects/personal-portfolio/paint-rose.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "CSS",
    "WebGL",
    "Nodemailer",
    "Font Awesome",
    "Devicon",
    "Vercel",
  ],

  date: "2026-12-20",
  category: "Portfolio",
  role: "Design & full-stack",
  status: "completed",

  liveUrl: "https://muddasar-ali.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Personal-Portfolio",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Personal Portfolio" },
        { type: "text", value: " is my main website. One page shows who I am, the technologies I use, the services I offer, where I have worked and my best projects, and ends with a chat to write to me." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "It comes in 8 color themes, each with a dark and a light mode, and a new theme runs over the page like glossy paint. The layout and the effects are written by hand, without a CSS framework or an animation library." }],
    },
  ],

  metrics: [
    { label: "Color themes", value: "8" },
    { label: "Sections", value: "7" },
    { label: "Icon fonts", value: "16 KB" },
    { label: "Runtime packages", value: "4" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Visitors give a portfolio a few seconds. In that time, mine has to say who I am, show real work and make it easy to write to me." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "A look of its own" }, { type: "text", value: " that people remember, and that doesn't come from a template." }],
        [{ type: "bold", value: "Effects with limits:" }, { type: "text", value: " they can't slow the page down or bother visitors who prefer less motion." }],
        [{ type: "bold", value: "Easy to keep current:" }, { type: "text", value: " a new job, skill or project should take minutes to add." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "The page is calm by default, and paint is the one idea that stands out." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Paint where it counts:" }, { type: "text", value: " it pours over the page when the theme changes and drips from the 404 page." }],
        [{ type: "bold", value: "Light on purpose:" }, { type: "text", value: " the effect is only drawn when it's needed, and the icon fonts hold only the icons in use." }],
        [{ type: "bold", value: "One text file per section:" }, { type: "text", value: " content stays apart from the code, so updates are quick." }],
      ],
    },
  ],

  features: [
    { icon: "fa-solid fa-fill-drip", title: "Liquid paint", description: "A new theme runs over the page as glossy paint, drawn with WebGL." },
    { icon: "fa-solid fa-palette", title: "8 color themes", description: "Each in dark and light. Your choice is remembered, with no flash of the wrong colors." },
    { icon: "fa-solid fa-comments", title: "Contact chat", description: "Asks one thing at a time, lets you fix any answer and keeps an unfinished message." },
    { icon: "fa-solid fa-shield-halved", title: "Protected messages", description: "The server checks every message and limits its length and how many one visitor can send." },
    { icon: "fa-solid fa-terminal", title: "Terminal bio", description: "The About section reads like a command line." },
    { icon: "fa-solid fa-icons", title: "Moving skill strips", description: "Five rows of technologies with their own logos, which stop under the mouse." },
    { icon: "fa-solid fa-droplet", title: "Dripping 404 page", description: "A wrong link ends in dripping paint, with buttons to the home page and the projects." },
    { icon: "fa-solid fa-universal-access", title: "Comfortable to use", description: "Works with the keyboard, stays readable in every theme and respects reduced motion." },
  ],

  gallery: [
    { src: "/projects/personal-portfolio/home.webp", caption: "Home" },
    { src: "/projects/personal-portfolio/paint-emerald.webp", caption: "Changing the theme" },
    { src: "/projects/personal-portfolio/all-themes.webp", caption: "All 8 themes, dark and light" },
    { src: "/projects/personal-portfolio/about.webp", caption: "About" },
    { src: "/projects/personal-portfolio/skills.webp", caption: "Skills" },
    { src: "/projects/personal-portfolio/services.webp", caption: "Services" },
    { src: "/projects/personal-portfolio/journey.webp", caption: "Work and education" },
    { src: "/projects/personal-portfolio/projects.webp", caption: "Projects" },
    { src: "/projects/personal-portfolio/light-mode.webp", caption: "Light mode, Violet theme" },
    { src: "/projects/personal-portfolio/contact-chat.webp", caption: "Contact chat" },
    { src: "/projects/personal-portfolio/not-found.webp", caption: "404 page" },
    { src: "/projects/personal-portfolio/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
