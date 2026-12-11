import { Project } from "..";

export const demoControlPanel: Project = {
  id: "demo-control-panel-2025",
  slug: "demo-control-panel",
  title: "Demo Control Panel",

  shortDescription:
    "A placeholder management interface showcasing different page layouts, reusable components, and sample content for development purposes.",

  heroImage: "/codeplay.png",

  techStack: [
    "React",
    "TypeScript",
    "Redux",
    "Node.js",
    "Express",
    "MongoDB",
    "Docker",
    "Jest",
  ],

  date: "2025-09-02",
  category: "Dashboard",
  role: "Prototype Developer",
  status: "completed",

  liveUrl: "#",
  githubUrl: "#",

  tagline:
    "A management interface built to show dense data screens without losing clarity.",

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Admin work meant editing records directly in the database, which was slow and easy to get wrong." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Direct database edits" }, { type: "text", value: " with no checks on what was written." }],
        [{ type: "bold", value: "No audit trail" }, { type: "text", value: ", so mistakes could not be traced back." }],
        [{ type: "bold", value: "Everyone had full access" }, { type: "text", value: ", whatever their role." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "A guarded control panel that exposes the same operations with validation and an audit trail behind them." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Guarded forms" }, { type: "text", value: " that validate every field before saving." }],
        [{ type: "bold", value: "An audit log" }, { type: "text", value: " that records who changed what, and when." }],
        [{ type: "bold", value: "Role-based access" }, { type: "text", value: " scoped to each screen and action." }],
        [{ type: "bold", value: "Bulk actions" }, { type: "text", value: " for the jobs that used to need a script." }],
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
    { label: "Records managed", value: "18k" },
    { label: "Query time", value: "120ms" },
    { label: "Admin screens", value: "12" },
    { label: "Errors cut", value: "70%" },
  ],

  features: [
    { icon: "fa-solid fa-table", title: "Data tables", description: "Sortable, filterable views over large record sets." },
    { icon: "fa-solid fa-shield-halved", title: "Validation layer", description: "Rules that stop bad data before it is written." },
    { icon: "fa-solid fa-clipboard-list", title: "Audit logging", description: "Every write recorded against the user who made it." },
    { icon: "fa-solid fa-user-lock", title: "Access control", description: "Permissions scoped per screen and per action." },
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
      id: "overview",
      screenTitle: "Overview",

      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "This overview section contains sample text designed to preview the appearance of long-form project descriptions. ",
            },
            {
              type: "bold",
              value: "Every sentence shown here is purely illustrative",
            },
            {
              type: "text",
              value: " and has no connection to an actual application.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Example summary card" }],
            [{ type: "text", value: "Placeholder statistics panel" }],
            [{ type: "text", value: "Temporary navigation widgets" }],
            [{ type: "text", value: "Illustrative information boxes" }],
            [{ type: "text", value: "Sample notification area" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "A reusable interface can include ",
            },
            {
              type: "highlight",
              value: "highlighted placeholder text",
            },
            {
              type: "text",
              value: " together with a simple ",
            },
            {
              type: "link",
              value: "sample link",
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
          label: "Placeholder Documentation",
          href: "#",
        },

        {
          type: "callout",
          variant: "success",
          content: [
            {
              type: "text",
              value:
                "This success message exists only to demonstrate the callout component.",
            },
          ],
        },
      ],
    },

    {
      id: "workspace",
      screenTitle: "Workspace",

      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The workspace section illustrates another content arrangement with different spacing and alignment options for reusable layouts.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Placeholder editor panel" }],
            [{ type: "text", value: "Sample filter controls" }],
            [{ type: "text", value: "Temporary content table" }],
            [{ type: "text", value: "Mock action buttons" }],
            [{ type: "text", value: "Example modal dialog" }],
            [{ type: "text", value: "Reusable form elements" }],
            [{ type: "text", value: "Illustrative dropdown menus" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "All interface sections are filled with ",
            },
            {
              type: "bold",
              value: "generic placeholder information",
            },
            {
              type: "text",
              value:
                " to make it easier to evaluate the page before real content is available.",
            },
          ],
        },
      ],
    },

    {
      id: "details",
      screenTitle: "Details",

      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Additional notes and descriptions can be placed in this section to simulate documentation or implementation details.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Placeholder detail one" }],
            [{ type: "text", value: "Placeholder detail two" }],
            [{ type: "text", value: "Placeholder detail three" }],
            [{ type: "text", value: "Placeholder detail four" }],
            [{ type: "text", value: "Placeholder detail five" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Every image shown throughout this project intentionally uses the same placeholder asset for consistency.",
            },
          ],
        },

        {
          type: "callout",
          variant: "info",
          content: [
            {
              type: "text",
              value:
                "Informational callout included only for demonstrating visual styles.",
            },
          ],
        },
      ],
    },

    {
      id: "summary",
      screenTitle: "Summary",

      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The closing section summarizes the placeholder project and provides another opportunity to verify layout consistency.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Reusable page sections" }],
            [{ type: "text", value: "Consistent typography examples" }],
            [{ type: "text", value: "Dummy screenshots" }],
            [{ type: "text", value: "Placeholder hyperlinks" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Replace this content with actual project information whenever the implementation is complete.",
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
                "This project is entirely fictional and intended only for testing the project detail page.",
            },
          ],
        },
      ],
    },
  ],
};