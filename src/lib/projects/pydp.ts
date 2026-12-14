import { Project } from "..";

export const pydp: Project = {
  id: "pydp",
  slug: "pydp",
  title: "PYDP",

  shortDescription:
    "A workspace where students find opportunities, learn policy writing and build a policy brief step by step.",

  heroImage: "/projects/pydp/home.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Radix UI",
    "Lucide",
    "Vercel",
  ],

  date: "2026-12-09",
  category: "Web App",
  role: "Frontend",
  status: "completed",

  liveUrl: "https://pydp.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/PYDP",

  overview: [
    { type: "paragraph", content: [{ type: "bold", value: "PYDP" }, { type: "text", value: " (Pakistan Youth Diplomacy & Policy Pathways) helps students go from caring about a public issue to writing a policy brief about it. Opportunities, lessons, drafting and feedback sit in one place." }] },
    { type: "paragraph", content: [{ type: "text", value: "It was built as a competition demo. Drafts and progress are saved in the browser, and the opportunities, reviews and submissions are samples." }] },
  ],

  metrics: [
    { label: "Pages", value: "7" },
    { label: "Lessons", value: "5" },
    { label: "Brief steps", value: "6" },
    { label: "Themes", value: "2" },
  ],

  problem: [
    { type: "paragraph", content: [{ type: "text", value: "Many students care about public issues but don't know how to turn an opinion into a proposal someone can act on." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Scattered steps:" }, { type: "text", value: " opportunities, lessons and writing tools live in different places." }],
        [{ type: "bold", value: "A blank page:" }, { type: "text", value: " a policy brief is hard to start without guidance." }],
        [{ type: "bold", value: "Long drafts" }, { type: "text", value: " have to survive a closed tab." }],
      ],
    },
  ],

  solution: [
    { type: "paragraph", content: [{ type: "text", value: "One guided path, where each step feeds the next." }] },
    {
      type: "list",
      ordered: true,
      items: [
        [{ type: "bold", value: "Discover:" }, { type: "text", value: " browse sample opportunities by category or search." }],
        [{ type: "bold", value: "Learn:" }, { type: "text", value: " five short lessons, each ending in an exercise." }],
        [{ type: "bold", value: "Draft:" }, { type: "text", value: " exercise answers flow into a six-step policy brief." }],
        [{ type: "bold", value: "Review:" }, { type: "text", value: " submit the draft, read sample feedback and note what changed." }],
      ],
    },
    { type: "callout", variant: "info", content: [{ type: "text", value: "A demo with sample data: nothing is sent to a real reviewer or mentor." }] },
  ],

  features: [
    { icon: "fa-solid fa-compass", title: "Opportunity map", description: "Search and filter sample scholarships, internships, dialogues and conferences." },
    { icon: "fa-solid fa-book-open", title: "Guided lessons", description: "Five lessons with worked examples, exercises and progress tracking." },
    { icon: "fa-solid fa-file-pen", title: "Policy Lab", description: "A six-step workspace, from naming the issue to the finished brief." },
    { icon: "fa-solid fa-comments", title: "Sample feedback", description: "Four review results show what a reviewer might say and what to do next." },
    { icon: "fa-solid fa-bars-progress", title: "Progress tracker", description: "Lessons, drafts, feedback and revisions are kept together on one page." },
    { icon: "fa-solid fa-floppy-disk", title: "Saves as you type", description: "Work is saved in the browser and stays in step across open tabs." },
  ],

  gallery: [
    { src: "/projects/pydp/home.webp", caption: "Home page" },
    { src: "/projects/pydp/opportunities.webp", caption: "Opportunity map" },
    { src: "/projects/pydp/learning-hub.webp", caption: "Learning Hub" },
    { src: "/projects/pydp/policy-lab.webp", caption: "Policy Lab" },
    { src: "/projects/pydp/recommendation.webp", caption: "Building the recommendation" },
    { src: "/projects/pydp/submission.webp", caption: "Submission page" },
    { src: "/projects/pydp/my-portfolio.webp", caption: "Progress and feedback" },
    { src: "/projects/pydp/review-results.webp", caption: "The four review results" },
    { src: "/projects/pydp/mentor-connect.webp", caption: "Mentor Connect" },
    { src: "/projects/pydp/home-dark.webp", caption: "Home page, dark theme" },
    { src: "/projects/pydp/my-portfolio-dark.webp", caption: "Progress page, dark theme" },
    { src: "/projects/pydp/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
