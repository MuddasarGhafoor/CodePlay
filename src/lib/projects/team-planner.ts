import { Project } from "..";

export const teamPlanner: Project = {
  id: "team-planner",
  slug: "team-planner",
  title: "Team Planner",

  shortDescription:
    "A task planner with personal and team spaces, three roles and a deliberately unreliable API, built in 48 hours.",

  heroImage: "/projects/team-planner/board.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Motion",
    "date-fns",
    "Vercel",
  ],

  date: "2026-12-04",
  category: "Web App",
  role: "Frontend",
  status: "completed",

  liveUrl: "https://team-planner-panthoris.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/Team-Planner-Panthoris",

  overview: [
    { type: "paragraph", content: [{ type: "bold", value: "Team Planner" }, { type: "text", value: " keeps personal and team tasks in two separate spaces, as a board or a list. In the team space, what you can do depends on your role: Owner, Member or Guest." }] },
    { type: "paragraph", content: [{ type: "text", value: "It was built in 48 hours as a take-home frontend test. The backend is a stand-in that waits a second on every request and fails one in five on purpose, so the interface has to handle slow and failed requests properly." }] },
  ],

  metrics: [
    { label: "Built in", value: "48h" },
    { label: "Spaces", value: "2" },
    { label: "Team roles", value: "3" },
    { label: "API failure rate", value: "20%" },
  ],

  problem: [
    { type: "paragraph", content: [{ type: "text", value: "The brief asked for an interface that stays clear even when the server doesn't behave." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Slow, failing requests:" }, { type: "text", value: " a one-second delay and a 20% failure rate." }],
        [{ type: "bold", value: "Different rights:" }, { type: "text", value: " owners, members and guests can each do different things." }],
        [{ type: "bold", value: "A free plan limit" }, { type: "text", value: " of five tasks in each space." }],
      ],
    },
  ],

  solution: [
    { type: "paragraph", content: [{ type: "text", value: "Every state the app can be in has its own clear screen." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Instant changes:" }, { type: "text", value: " a task moves at once, and moves back with a Retry button if the request fails." }],
        [{ type: "bold", value: "Rules checked twice:" }, { type: "text", value: " the interface blocks what a role can't do, and so does the API." }],
        [{ type: "bold", value: "Nothing lost:" }, { type: "text", value: " tasks and settings survive a refresh." }],
      ],
    },
    { type: "callout", variant: "info", content: [{ type: "text", value: "There's no real server: tasks are saved only in your browser." }] },
  ],

  features: [
    { icon: "fa-solid fa-table-columns", title: "Board and list views", description: "Switch between status columns and a list, and the choice is remembered." },
    { icon: "fa-solid fa-users-gear", title: "Team roles", description: "Owners can do everything, members can't delete, and guests can only look." },
    { icon: "fa-solid fa-rotate-right", title: "Retry when it fails", description: "Loading, error and empty screens, with a retry where a request can fail." },
    { icon: "fa-solid fa-filter", title: "Search, filter and sort", description: "Find tasks by title or status, and sort them by due date, newest or title." },
    { icon: "fa-solid fa-calendar-day", title: "Due-date badges", description: "Overdue, due today, soon and later stand out at a glance." },
    { icon: "fa-solid fa-rocket", title: "Upgrade prompt", description: "Adding a sixth task explains the free plan's limit instead of just failing." },
  ],

  gallery: [
    { src: "/projects/team-planner/board.webp", caption: "Team board" },
    { src: "/projects/team-planner/list-view.webp", caption: "List view as a Member" },
    { src: "/projects/team-planner/personal-space.webp", caption: "Personal space" },
    { src: "/projects/team-planner/new-task.webp", caption: "New task" },
    { src: "/projects/team-planner/guest-view.webp", caption: "View as a Guest" },
    { src: "/projects/team-planner/upgrade-prompt.webp", caption: "Free plan limit" },
    { src: "/projects/team-planner/error-retry.webp", caption: "Failed request with Retry" },
    { src: "/projects/team-planner/dark-theme.webp", caption: "Dark theme" },
    { src: "/projects/team-planner/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
