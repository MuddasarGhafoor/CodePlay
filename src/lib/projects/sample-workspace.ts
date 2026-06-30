import { Project } from "..";

export const sampleWorkspace: Project = {
  id: "sample-workspace-2025",
  slug: "sample-workspace",
  title: "Sample Workspace",

  shortDescription:
    "A fictional project created for demonstrating reusable layouts, content sections, and UI components with placeholder data.",

  heroImage: "/codeplay.png",

  techStack: [
    "Framework Alpha",
    "Library Beta",
    "Tool Gamma",
    "Platform Delta",
    "Package Epsilon",
    "Service Zeta",
  ],

  year: 2025,
  role: "UI Prototype Developer",
  status: "completed",
  featured: true,

  liveUrl: "#",
  githubUrl: "#",

  longDescription:
    "This placeholder project exists purely to test page layouts and reusable content structures. Every description, list item, image, and link is intentionally generic and can be replaced with real project information later.",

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
      imageOnRight: true,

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