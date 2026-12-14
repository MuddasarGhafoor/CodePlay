import { Project } from "..";

export const dsaVisuals: Project = {
  id: "dsa-visuals",
  slug: "dsa-visuals",
  title: "DSA Visuals",

  shortDescription:
    "See how 111 data structures and algorithms topics work, one step at a time and on your own input.",

  heroImage: "/projects/dsa-visuals/home.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Markdown",
    "Lucide",
    "Vercel",
  ],

  date: "2026-12-09",
  category: "Web App",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://dsa-visuals-ten.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/DSA-Visuals",

  overview: [
    { type: "paragraph", content: [{ type: "bold", value: "DSA Visuals" }, { type: "text", value: " shows how data structures and algorithms work, one operation at a time. Each of its 111 topics has a written guide and a simulator that runs on your own input." }] },
    { type: "paragraph", content: [{ type: "text", value: "Values swap, trees rotate and tables fill while a side panel explains what is happening and why. Everything runs in the browser, so there's nothing to install or sign up for." }] },
  ],

  metrics: [
    { label: "Topics", value: "111" },
    { label: "Guides", value: "111" },
    { label: "Simulators", value: "111" },
    { label: "Categories", value: "10" },
  ],

  problem: [
    { type: "paragraph", content: [{ type: "text", value: "Many visualizers show the result of an algorithm but skip the work in between." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Missing steps" }, { type: "text", value: " make it hard to see why something happened." }],
        [{ type: "bold", value: "Fixed examples" }, { type: "text", value: " can't answer \"what if I change this?\"" }],
        [{ type: "bold", value: "Theory and practice" }, { type: "text", value: " usually live in different places." }],
      ],
    },
  ],

  solution: [
    { type: "paragraph", content: [{ type: "text", value: "Every algorithm is broken into single operations that you can play, pause and step through." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Explained steps:" }, { type: "text", value: " each one says what is happening and why." }],
        [{ type: "bold", value: "Your own input:" }, { type: "text", value: " type your values, or start from an example." }],
        [{ type: "bold", value: "Guide and simulator together:" }, { type: "text", value: " each explanation is one click from the real thing." }],
      ],
    },
  ],

  features: [
    { icon: "fa-solid fa-forward-step", title: "Step-by-step playback", description: "Play, pause, step or jump to any moment, from half speed to 4x." },
    { icon: "fa-solid fa-book-open", title: "A guide for every topic", description: "Worked examples, Python code, complexity and common mistakes." },
    { icon: "fa-solid fa-sitemap", title: "Trees that move", description: "Watch search, insert, delete and all four AVL rotations happen on the tree itself." },
    { icon: "fa-solid fa-calculator", title: "Expression evaluator", description: "Type infix, prefix or postfix and watch the tree collapse into the answer." },
    { icon: "fa-solid fa-list-check", title: "Checked answers", description: "Tests compare the simulators with known results and thousands of random inputs." },
    { icon: "fa-solid fa-magnifying-glass", title: "Quick search", description: "Press Ctrl K to find any topic, guide section or tool." },
  ],

  gallery: [
    { src: "/projects/dsa-visuals/home.webp", caption: "Home page" },
    { src: "/projects/dsa-visuals/topics.webp", caption: "All topics" },
    { src: "/projects/dsa-visuals/topic-guide.webp", caption: "A topic guide" },
    { src: "/projects/dsa-visuals/dijkstra.webp", caption: "Dijkstra simulator" },
    { src: "/projects/dsa-visuals/merge-sort.webp", caption: "Merge sort simulator" },
    { src: "/projects/dsa-visuals/expression.webp", caption: "Expression evaluator" },
    { src: "/projects/dsa-visuals/binary-search-tree.webp", caption: "Binary search tree" },
    { src: "/projects/dsa-visuals/avl-tree.webp", caption: "AVL tree before a rotation" },
    { src: "/projects/dsa-visuals/tower-of-hanoi.webp", caption: "Tower of Hanoi" },
    { src: "/projects/dsa-visuals/n-queens.webp", caption: "N-Queens" },
    { src: "/projects/dsa-visuals/dark-theme.webp", caption: "Dark theme" },
    { src: "/projects/dsa-visuals/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
