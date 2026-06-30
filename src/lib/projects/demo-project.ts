import { Project } from "..";

export const demoProject: Project = {
  id: "demo-project-2025",
  slug: "demo-project",
  title: "Demo Project",

  shortDescription:
    "A placeholder project showcasing various content blocks, layouts, lists, callouts, links, and screenshots for testing purposes.",

  heroImage: "/codeplay.png",

  techStack: [
    "Technology One",
    "Technology Two",
    "Technology Three",
    "Technology Four",
    "Technology Five",
    "Technology Six",
  ],

  year: 2025,
  role: "Demo Developer",
  status: "completed",
  featured: true,

  liveUrl: "#",
  githubUrl: "#",

  longDescription:
    "This is a completely dummy project created to demonstrate how project pages are structured. All text, screenshots, links, and descriptions are placeholders intended only for development and UI testing.",

  sections: [
    {
      id: "overview",
      screenTitle: "Overview Section",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ",
            },
            {
              type: "bold",
              value: "This highlighted sentence is only placeholder content",
            },
            {
              type: "text",
              value:
                " used to demonstrate paragraph formatting within the project page.",
            },
          ],
        },

        {
          type: "list",
          ordered: true,
          items: [
            [{ type: "text", value: "Placeholder feature one" }],
            [{ type: "text", value: "Placeholder feature two" }],
            [{ type: "text", value: "Placeholder feature three" }],
            [{ type: "text", value: "Placeholder feature four" }],
            [{ type: "text", value: "Placeholder feature five" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Additional placeholder text can include a ",
            },
            {
              type: "highlight",
              value: "highlighted phrase",
            },
            {
              type: "text",
              value: " alongside a sample ",
            },
            {
              type: "link",
              value: "dummy link",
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
          label: "Placeholder Resource",
          href: "#",
        },

        {
          type: "callout",
          variant: "success",
          content: [
            {
              type: "text",
              value:
                "This success callout is only included to demonstrate styling.",
            },
          ],
        },
      ],
    },

    {
      id: "features",
      screenTitle: "Features Section",
      screenshot: "/codeplay.png",
      imageOnRight: true,

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Example capability A" }],
            [{ type: "text", value: "Example capability B" }],
            [{ type: "text", value: "Example capability C" }],
            [{ type: "text", value: "Example capability D" }],
            [{ type: "text", value: "Example capability E" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value: "Another paragraph with ",
            },
            {
              type: "bold",
              value: "placeholder emphasized text",
            },
            {
              type: "text",
              value:
                " to verify typography and spacing throughout the layout.",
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
                "This informational callout exists solely for UI preview purposes.",
            },
          ],
        },
      ],
    },

    {
      id: "details",
      screenTitle: "Additional Details",
      screenshot: "/codeplay.png",

      blocks: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "Curabitur blandit tempus porttitor. Nulla vitae elit libero, a pharetra augue. Donec ullamcorper nulla non metus auctor fringilla.",
            },
          ],
        },

        {
          type: "list",
          items: [
            [{ type: "text", value: "Placeholder item one" }],
            [{ type: "text", value: "Placeholder item two" }],
            [{ type: "text", value: "Placeholder item three" }],
            [{ type: "text", value: "Placeholder item four" }],
            [{ type: "text", value: "Placeholder item five" }],
          ],
        },

        {
          type: "paragraph",
          content: [
            {
              type: "text",
              value:
                "All screenshots use the same placeholder image, and every external reference points to a dummy destination.",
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
                "Warning callout placeholder used to verify different callout variants.",
            },
          ],
        },
      ],
    },
  ],
};