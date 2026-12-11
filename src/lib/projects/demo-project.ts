import { Project } from "..";

export const demoProject: Project = {
  id: "demo-project-2025",
  slug: "demo-project",
  title: "Demo Project",

  shortDescription:
    "A placeholder project showcasing various content blocks, layouts, lists, callouts, links, and screenshots for testing purposes.",

  heroImage: "/codeplay.png",

  techStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
  ],

  date: "2025-11-08",
  category: "Web App",
  role: "Demo Developer",
  status: "completed",

  liveUrl: "#",
  githubUrl: "#",

  tagline:
    "A placeholder build used to demonstrate how a full project case study reads from top to bottom.",

  demoVideo: "/videos/demo-project.mp4",

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "The client had no single place to view their work, and every request arrived through a different channel with no record of what was agreed." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "Scattered requests" }, { type: "text", value: " arrived by email, chat and phone, with no single inbox." }],
        [{ type: "bold", value: "No shared history" }, { type: "text", value: " of what had been agreed, changed or dropped." }],
        [{ type: "bold", value: "Slow handovers" }, { type: "text", value: " every time someone new joined the project." }],
      ],
    },
    {
      type: "callout",
      variant: "warning",
      content: [{ type: "text", value: "Roughly a third of each week went on chasing updates instead of doing the work." }],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "A single interface that collects the work in one place, with a clear record of every request and its current state." }],
    },
    {
      type: "list",
      ordered: true,
      items: [
        [{ type: "bold", value: "Collect" }, { type: "text", value: " every request in one place, whichever channel it came from." }],
        [{ type: "bold", value: "Track" }, { type: "text", value: " each one through clear states, from new to done." }],
        [{ type: "bold", value: "Record" }, { type: "text", value: " every change, so the history answers its own questions." }],
      ],
    },
    {
      type: "callout",
      variant: "success",
      content: [{ type: "text", value: "Requests now have one place to live and one click to update." }],
    },
  ],

  overview: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Everything on this page is placeholder copy. It exists so the layout, spacing and section order can be judged before the real write up is added." }],
    },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "The finished build brings " },
        { type: "bold", value: "requests, progress and history" },
        { type: "text", value: " into one interface, with a " },
        { type: "highlight", value: "component library" },
        { type: "text", value: " the team can keep extending after hand over." },
      ],
    },
  ],

  metrics: [
    { label: "Load time", value: "0.9s" },
    { label: "Lighthouse", value: "98" },
    { label: "Screens built", value: "24" },
    { label: "Delivery", value: "6 weeks" },
  ],

  features: [
    { icon: "fa-solid fa-mobile-screen", title: "Responsive interface", description: "Every screen laid out for phone, tablet and desktop." },
    { icon: "fa-solid fa-cubes", title: "Component library", description: "Reusable pieces the team can extend without redesigning." },
    { icon: "fa-solid fa-book-open", title: "Documentation", description: "A written handover covering setup, structure and deployment." },
    { icon: "fa-solid fa-rocket", title: "Deployment pipeline", description: "Automated builds so a push reaches production safely." },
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