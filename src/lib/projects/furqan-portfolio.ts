import { Project } from "..";

export const furqanPortfolio: Project = {
  id: "furqan-portfolio",
  slug: "furqan-portfolio",
  title: "Furqan Portfolio",

  shortDescription:
    "A developer portfolio designed around fabric, with a 3D cloth banner that moves in the breeze and follows your cursor.",

  heroImage: "/projects/furqan-portfolio/both-themes.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Three.js",
    "Motion",
    "shadcn/ui",
    "WebGL",
    "Vercel",
  ],

  date: "2026-12-09",
  category: "Portfolio",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://furqan-portfolio-omega.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Furqan-Portfolio",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Furqan Portfolio" },
        { type: "text", value: " is a portfolio site for Furqan Arshad, a full-stack developer in Lahore. The whole design is built around fabric: the home page opens with a printed banner pegged to a line, and it hangs, folds and sways like real cloth." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Cards across the site swell, ripple or swing under the cursor, and each case study plays a drawn preview of its app. The projects, clients and testimonials are made-up examples." }],
    },
  ],

  metrics: [
    { label: "Pages", value: "12" },
    { label: "Cloth materials", value: "4" },
    { label: "Drawn previews", value: "6" },
    { label: "Themes", value: "2" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Most developer portfolios look alike. This one needed an idea people would remember, without becoming slow or hard to use." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "One clear idea" }, { type: "text", value: " that runs through every page." }],
        [{ type: "bold", value: "3D and motion" }, { type: "text", value: " that don't hold up the first view." }],
        [{ type: "bold", value: "Still comfortable" }, { type: "text", value: " for visitors who use a keyboard or prefer less motion." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Everything is treated as a piece of fabric, and the 3D arrives only when the page is ready." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "A flat banner first:" }, { type: "text", value: " the print shows right away, then turns into moving cloth." }],
        [{ type: "bold", value: "Four materials" }, { type: "text", value: " give the cards their own feel: pillow, silk, hanging tag and flag." }],
        [{ type: "bold", value: "Rest when still:" }, { type: "text", value: " cards stop animating once they settle, the banner pauses when it's off screen, and both stay still for visitors who prefer less motion." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "The projects, clients, numbers and testimonials on the site are made-up examples." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-wind", title: "3D cloth banner", description: "A printed banner hangs from five pegs, sways in a breeze and follows the cursor." },
    { icon: "fa-solid fa-layer-group", title: "Soft cloth cards", description: "Cards swell, ripple, swing or wave, depending on their material." },
    { icon: "fa-solid fa-circle-play", title: "Animated previews", description: "Each case study plays a drawn version of its app, like a short screen recording." },
    { icon: "fa-solid fa-filter", title: "Work filter", description: "Pick a category and the project cards glide to their new places." },
    { icon: "fa-solid fa-circle-half-stroke", title: "Light and dark themes", description: "Follows the system setting until you pick one, then remembers it." },
  ],

  gallery: [
    { src: "/projects/furqan-portfolio/home.webp", caption: "Home page" },
    { src: "/projects/furqan-portfolio/home-dark.webp", caption: "Home page, dark theme" },
    { src: "/projects/furqan-portfolio/selected-work.webp", caption: "Selected work" },
    { src: "/projects/furqan-portfolio/work.webp", caption: "Work page" },
    { src: "/projects/furqan-portfolio/category-filter.webp", caption: "Category filter" },
    { src: "/projects/furqan-portfolio/case-study.webp", caption: "A case study" },
    { src: "/projects/furqan-portfolio/about.webp", caption: "About page" },
    { src: "/projects/furqan-portfolio/services.webp", caption: "Services page" },
    { src: "/projects/furqan-portfolio/flip-cards.webp", caption: "Cards that turn over" },
    { src: "/projects/furqan-portfolio/contact.webp", caption: "Contact page" },
    { src: "/projects/furqan-portfolio/demo-notice.webp", caption: "Demo notice" },
    { src: "/projects/furqan-portfolio/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
