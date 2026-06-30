import { Project } from "..";

export const showcaseProject: Project = {
  id: "showcase-project-2025",
  slug: "showcase-project",
  title: "Showcase Project",

  shortDescription:
    "A fictional showcase project created to demonstrate layouts, reusable sections, and different content block styles using placeholder data.",

  heroImage: "/codeplay.png",

  techStack: [
    "Framework Alpha",
    "Framework Beta",
    "Library Gamma",
    "Utility Delta",
    "Platform Epsilon",
    "Tool Zeta",
  ],

  year: 2025,
  role: "UI Demonstration",
  status: "completed",
  featured: true,

  liveUrl: "#",
  githubUrl: "#",

  longDescription:
    "This project is entirely composed of placeholder content. It exists solely to preview the appearance of project pages, allowing layouts, typography, screenshots, and reusable components to be tested before real content is introduced.",

  sections: [
    {
      id: "introduction",
      screenTitle: "Introduction",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "This opening section demonstrates a simple combination of text and formatting. ",
            },
            {
              type: "bold",
              value: "Everything displayed is sample content",
            },
            {
              type: "text",
              value:
                " created exclusively for interface testing.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Placeholder introduction" }],
            [{ type: "text", value: "Example layout spacing" }],
            [{ type: "text", value: "Sample typography styles" }],
            [{ type: "text", value: "Reusable content blocks" }],
            [{ type: "text", value: "Illustrative page structure" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "This section also includes a ",
            },
            {
              type: "highlight",
              value: "highlighted placeholder",
            },
            {
              type: "text",
              value: " and a ",
            },
            {
              type: "link",
              value: "dummy reference",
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
          label: "Placeholder Link",
          href: "#",
        },

        {
          type: "callout",
          variant: "success",
          content: [
            {
              type: "text",
              value:
                "This callout is included only to preview the success style.",
            },
          ],
        },
      ],
    },

    {
      id: "layout",
      screenTitle: "Layout Preview",
      screenshot: "/codeplay.png",
      imageOnRight: true,

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The second section presents another arrangement of reusable blocks, helping verify spacing, alignment, and responsiveness.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Example content card" }],
            [{ type: "text", value: "Temporary sidebar" }],
            [{ type: "text", value: "Placeholder image container" }],
            [{ type: "text", value: "Mock information panel" }],
            [{ type: "text", value: "Reusable button styles" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "All visual elements are supported by ",
            },
            {
              type: "bold",
              value: "generic placeholder descriptions",
            },
            {
              type: "text",
              value:
                " that can easily be replaced with production-ready content.",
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
                "The information shown here has no functional meaning and is used only for demonstration.",
            },
          ],
        },
      ],
    },

    {
      id: "documentation",
      screenTitle: "Documentation",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "The final section represents documentation or additional notes that might appear within a larger project showcase.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Placeholder documentation item" }],
            [{ type: "text", value: "Example implementation note" }],
            [{ type: "text", value: "Temporary reminder" }],
            [{ type: "text", value: "Sample checklist entry" }],
            [{ type: "text", value: "Future placeholder update" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Every screenshot uses the same placeholder image and every hyperlink intentionally points to a dummy destination.",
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
                "Replace all placeholder text, links, and screenshots before publishing a real project.",
            },
          ],
        },
      ],
    },
  ],
};