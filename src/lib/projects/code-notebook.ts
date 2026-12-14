import { Project } from "..";

export const codeNotebook: Project = {
  id: "code-notebook",
  slug: "code-notebook",
  title: "Code Notebook",

  shortDescription:
    "A developer blog with search, category filters and a reading progress bar, where every post is a simple Markdown file.",

  heroImage: "/projects/code-notebook/both-themes.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Markdown",
    "Framer Motion",
    "Typed.js",
    "Vercel",
  ],

  date: "2025-12-31",
  category: "Website",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://code-notebook-five.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Code-Notebook",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "Code Notebook" },
        { type: "text", value: " is a blog for developers, covering React, Next.js, TypeScript, CSS and AI. Readers can search posts, filter them by category and see how far they've read." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Every post is a Markdown file in the project, and its page is generated when the site is built, so it loads fast and needs no database. The 16 articles are AI-generated samples that show the blog with realistic content." }],
    },
  ],

  metrics: [
    { label: "Posts", value: "16" },
    { label: "Categories", value: "5" },
    { label: "Databases", value: "0" },
    { label: "Themes", value: "2" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "A blog should be easy to publish on and pleasant to read. Many need a database and an admin panel before the first post goes live." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Publishing" }, { type: "text", value: " should take one file, not a whole system." }],
        [{ type: "bold", value: "Finding a post" }, { type: "text", value: " should stay quick as the list grows." }],
        [{ type: "bold", value: "Long articles" }, { type: "text", value: " should be comfortable to read on any screen." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Posts are files, and the site turns them into pages when it's built." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "One Markdown file per post" }, { type: "text", value: " holds the article, its date, category and cover image." }],
        [{ type: "bold", value: "Ready-made pages" }, { type: "text", value: " are generated for every post, so nothing is looked up when a reader opens one." }],
        [{ type: "bold", value: "Search and filters" }, { type: "text", value: " run in the browser and update as you type." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "The articles are AI-generated samples, written to show the blog with realistic content." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-file-lines", title: "Markdown posts", description: "Add one file and the post appears, sorted by date, with its own page." },
    { icon: "fa-solid fa-magnifying-glass", title: "Search and filters", description: "Find posts by title or summary, or narrow them down by category." },
    { icon: "fa-solid fa-bars-progress", title: "Reading progress", description: "A bar beside each article shows how much has been read." },
    { icon: "fa-solid fa-circle-half-stroke", title: "Dark and light themes", description: "One button switches the theme, and the site remembers the choice." },
    { icon: "fa-solid fa-angles-down", title: "Loads as you scroll", description: "The blog shows five posts first and adds more on the way down." },
    { icon: "fa-solid fa-share-nodes", title: "Share button", description: "Opens the device's share menu, or copies the link if there isn't one." },
  ],

  gallery: [
    { src: "/projects/code-notebook/home.webp", caption: "Home page" },
    { src: "/projects/code-notebook/latest-posts.webp", caption: "Latest posts" },
    { src: "/projects/code-notebook/blog.webp", caption: "Blog page" },
    { src: "/projects/code-notebook/search.webp", caption: "Search results" },
    { src: "/projects/code-notebook/category-filter.webp", caption: "Category filter" },
    { src: "/projects/code-notebook/post.webp", caption: "A post" },
    { src: "/projects/code-notebook/reading-progress.webp", caption: "Reading progress bar" },
    { src: "/projects/code-notebook/about.webp", caption: "About page" },
    { src: "/projects/code-notebook/contact-message.webp", caption: "Contact form's demo message" },
    { src: "/projects/code-notebook/home-light.webp", caption: "Home page, light theme" },
    { src: "/projects/code-notebook/post-light.webp", caption: "A post, light theme" },
    { src: "/projects/code-notebook/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
