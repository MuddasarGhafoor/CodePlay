import { Project } from "..";

export const sampleWorkspace: Project = {
  id: "sample-workspace-2025",
  slug: "sample-workspace",
  title: "Sample Workspace",

  shortDescription:
    "A fictional project created for demonstrating reusable layouts, content sections, and UI components with placeholder data.",

  heroImage: "/codeplay.png",

  techStack: [
    "Vue.js",
    "Vite",
    "Firebase",
    "Tailwind CSS",
    "Chart.js",
    "Figma",
    "Vercel",
  ],

  date: "2025-06-20",
  category: "Dashboard",
  role: "UI Prototype Developer",
  status: "completed",

  liveUrl: "#",
  githubUrl: "#",

  tagline:
    "A fictional workspace tool built to show how layouts and reusable sections hold together.",

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Work was tracked across scattered spreadsheets, so nobody could say what state a task was actually in." }],
    },
    {
      type: "list",
      ordered: true,
      items: [
        [{ type: "bold", value: "Spreadsheets" }, { type: "text", value: " kept by each team, each in its own format." }],
        [{ type: "bold", value: "Status meetings" }, { type: "text", value: " just to learn where work stood." }],
        [{ type: "bold", value: "Lost context" }, { type: "text", value: " whenever a task changed hands." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "One shared workspace where every task has an owner, a state and a history that anyone can read." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "One board" }, { type: "text", value: " shared by every team, with the same states for all." }],
        [{ type: "bold", value: "Owners and due dates" }, { type: "text", value: " on every task, visible at a glance." }],
        [{ type: "bold", value: "A full history" }, { type: "text", value: " so a handover takes minutes, not a meeting." }],
      ],
    },
  ],

  overview: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Everything on this page is placeholder copy. It exists so the layout, spacing and section order can be judged before the real write up is added." }],
    },
  ],

  metrics: [
    { label: "Tasks tracked", value: "1.2k" },
    { label: "Time saved", value: "40%" },
    { label: "Active users", value: "85" },
    { label: "Uptime", value: "99.9%" },
  ],

  features: [
    { icon: "fa-solid fa-table-columns", title: "Task board", description: "Drag and drop states with instant updates for everyone." },
    { icon: "fa-solid fa-users-gear", title: "Role permissions", description: "Separate access for owners, editors and viewers." },
    { icon: "fa-solid fa-clock-rotate-left", title: "Activity history", description: "A readable trail of who changed what and when." },
    { icon: "fa-solid fa-file-export", title: "Export tools", description: "One click export for reporting outside the app." },
  ],

  gallery: [
    { src: "/codeplay.png", caption: "Home screen" },
    { src: "/codeplay.png", caption: "Dashboard" },
    { src: "/codeplay.png", caption: "Detail view" },
    { src: "/codeplay.png", caption: "Settings" },
    { src: "/codeplay.png", caption: "Mobile view" },
  ],

  sections: [
    {
      id: "dashboard",
      screenTitle: "Dashboard Preview",

      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "This section introduces a completely fictional dashboard used only for testing visual presentation. ",
            },
            {
              type: "bold",
              value: "No real functionality is represented here",
            },
            {
              type: "text",
              value:
                ", making it suitable for development and layout previews.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Example widget layout" }],
            [{ type: "text", value: "Placeholder navigation panel" }],
            [{ type: "text", value: "Demo statistics cards" }],
            [{ type: "text", value: "Sample activity feed" }],
            [{ type: "text", value: "Temporary action buttons" }],
            [{ type: "text", value: "Illustrative status indicators" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The page includes multiple reusable UI elements with a ",
            },
            {
              type: "highlight",
              value: "generic demonstration layout",
            },
            {
              type: "text",
              value: " and an optional ",
            },
            {
              type: "link",
              value: "reference link",
              href: "#",
            },
            {
              type: "text",
              value: ".",
            },
          ],
        },

        {
          type: "linkBlock",
          label: "View Placeholder Resource",
          href: "#",
        },

        {
          type: "callout",
          variant: "info",
          content: [
            {
              type: "text",
              value:
                "All information shown in this section is intentionally fictional.",
            },
          ],
        },
      ],
    },

    {
      id: "components",
      screenTitle: "Component Showcase",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Reusable interface components are displayed here to verify spacing, typography, alignment, and responsiveness throughout the page.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Card component example" }],
            [{ type: "text", value: "Modal placeholder" }],
            [{ type: "text", value: "Button variations" }],
            [{ type: "text", value: "Input field examples" }],
            [{ type: "text", value: "Badge and tag samples" }],
            [{ type: "text", value: "Tooltip demonstration" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "Each block is filled with ",
            },
            {
              type: "bold",
              value: "temporary placeholder content",
            },
            {
              type: "text",
              value:
                " so the overall page structure can be reviewed before production data is added.",
            },
          ],
        },

        {
          type: "callout",
          variant: "success",
          content: [
            {
              type: "text",
              value:
                "Useful for validating reusable design components during development.",
            },
          ],
        },
      ],
    },

    {
      id: "notes",
      screenTitle: "Development Notes",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The final section provides additional placeholder notes intended to simulate longer project documentation.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Sample documentation point" }],
            [{ type: "text", value: "Temporary implementation note" }],
            [{ type: "text", value: "Placeholder testing checklist" }],
            [{ type: "text", value: "Example deployment reminder" }],
            [{ type: "text", value: "Future enhancement placeholder" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Replace these paragraphs, lists, screenshots, and links with real project details whenever they become available.",
            },
          ],
        },

        {
          type: "callout",
          variant: "warning",
          content: [
            {
              type: "text",
              value:
                "This entire project is dummy content intended only for testing purposes.",
            },
          ],
        },
      ],
    },
  ],
};