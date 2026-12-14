import { Project } from "..";

export const cuiGrades: Project = {
  id: "cui-grades",
  slug: "cui-grades",
  title: "CUI Grades",

  shortDescription:
    "Internal marks, GPA and CGPA calculators for COMSATS students, with a planner that shows the marks a target grade needs.",

  heroImage: "/projects/cui-grades/home.webp",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "SVG",
    "Vercel",
  ],

  date: "2026-12-09",
  category: "Web App",
  role: "Design & frontend",
  status: "completed",

  liveUrl: "https://cui-grades.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/CUI-Grades",

  overview: [
    { type: "paragraph", content: [{ type: "bold", value: "CUI Grades" }, { type: "text", value: " works out internal marks, semester GPA and CGPA for COMSATS students on the university's official grading scale. The usual totals are already filled in, and results update as you type." }] },
    { type: "paragraph", content: [{ type: "text", value: "It's private by design: no accounts, no tracking, and nothing you type leaves your browser." }] },
  ],

  metrics: [
    { label: "Calculators", value: "3" },
    { label: "Grades covered", value: "11" },
    { label: "Runtime packages", value: "3" },
    { label: "Trackers", value: "0" },
  ],

  problem: [
    { type: "paragraph", content: [{ type: "text", value: "Working out internal marks by hand means remembering every total, every weight and how theory and lab combine." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Many weights:" }, { type: "text", value: " quizzes, assignments, midterms and finals all count differently." }],
        [{ type: "bold", value: "Theory and lab" }, { type: "text", value: " combine by credit hours." }],
        [{ type: "bold", value: "The real question" }, { type: "text", value: ", \"what do I still need for an A?\", takes even more maths." }],
      ],
    },
  ],

  solution: [
    { type: "paragraph", content: [{ type: "text", value: "The handbook's rules are built in, so students only type their marks." }] },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Ready to fill in:" }, { type: "text", value: " every usual total is set, and can be changed." }],
        [{ type: "bold", value: "Target Grade:" }, { type: "text", value: " pick a grade and see the marks each empty box needs." }],
        [{ type: "bold", value: "One flow:" }, { type: "text", value: " results move from marks to GPA to CGPA with one click." }],
      ],
    },
    { type: "callout", variant: "info", content: [{ type: "text", value: "An unofficial student project, not affiliated with COMSATS University Islamabad." }] },
  ],

  features: [
    { icon: "fa-solid fa-clipboard-list", title: "Internal marks", description: "Theory and lab marks combine by credit hours into one course grade." },
    { icon: "fa-solid fa-bullseye", title: "Target Grade", description: "See what each empty box needs, and whether that's easy, a stretch or hard." },
    { icon: "fa-solid fa-chart-line", title: "GPA and CGPA", description: "Add one semester quickly, or list them all and get a trend chart." },
    { icon: "fa-solid fa-file-export", title: "Image and PDF", description: "Save a summary image to share, or print a report on one A4 page." },
    { icon: "fa-solid fa-keyboard", title: "Keyboard first", description: "Enter or Tab jumps straight to the next mark box." },
    { icon: "fa-solid fa-shield-halved", title: "Private by design", description: "No accounts, cookies or analytics. Marks are saved only in your browser." },
  ],

  gallery: [
    { src: "/projects/cui-grades/home.webp", caption: "Home page" },
    { src: "/projects/cui-grades/internal-marks.webp", caption: "Internal marks" },
    { src: "/projects/cui-grades/target-grade.webp", caption: "Target Grade" },
    { src: "/projects/cui-grades/gpa-calculator.webp", caption: "GPA calculator" },
    { src: "/projects/cui-grades/cgpa-semesters.webp", caption: "CGPA by semester" },
    { src: "/projects/cui-grades/cgpa-quick.webp", caption: "Quick CGPA" },
    { src: "/projects/cui-grades/guide.webp", caption: "Grading guide" },
    { src: "/projects/cui-grades/light-theme.webp", caption: "Light theme" },
    { src: "/projects/cui-grades/phone-layouts.webp", caption: "Phone layouts" },
  ],

  sections: [],
};
