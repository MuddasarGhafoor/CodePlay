import { demoProject } from "./projects/demo-project";
import { sampleWorkspace } from "./projects/sample-workspace";
import { demoControlPanel } from "./projects/demo-control-panel";
import { showcaseProject } from "./projects/showcase-project";

export type RichTextNode =
  | { type: "text"; value: string }
  | { type: "bold"; value: string }
  | { type: "highlight"; value: string }
  | { type: "link"; value: string; href: string; external?: boolean };

export type ContentBlock =
  | {
    type: "paragraph";
    content: RichTextNode[];
  }
  | {
    type: "list";
    items: RichTextNode[][];
    ordered?: boolean;
  }
  | {
    type: "linkBlock";
    label: string;
    href: string;
    external?: boolean;
  }
  | {
    type: "callout";
    content: RichTextNode[];
    variant?: "info" | "warning" | "success";
  };


export interface ProjectDetailSection {
  id: string;
  screenTitle: string;
  blocks: ContentBlock[];
  screenshot: string;
  imageOnRight?: boolean;
}

/* a single headline number, shown in the results row */
export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectDeliverable {
  title: string;
  description?: string;
}

export interface ProjectShot {
  src: string;
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroImage: string;

  /* "YYYY-MM-DD" - the date the project was finished, used to sort the grid */
  date: string;
  category: string;

  techStack: string[];

  /* the accordion at the foot of the page, one entry per screen */
  sections: ProjectDetailSection[];

  /* one line under the title, kept shorter than the card description */
  tagline?: string;

  /* an mp4 in public/, or a youtube or vimeo embed url */
  demoVideo?: string;

  problem?: ContentBlock[];
  solution?: ContentBlock[];
  overview?: ContentBlock[];

  metrics?: ProjectMetric[];
  deliverables?: ProjectDeliverable[];
  gallery?: ProjectShot[];

  liveUrl?: string;
  githubUrl?: string;

  role?: string;
  status?: "completed" | "in-progress" | "archived";
}

const allProjects: Project[] = [
  demoProject,
  sampleWorkspace,
  demoControlPanel,
  showcaseProject
]

/* newest first, so the grid never needs manual reordering */
export const projects: Project[] = [...allProjects].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

export const categories: string[] = [
  ...new Set(projects.map((project) => project.category))
].sort()

export const techStack: string[] = [
  ...new Set(projects.flatMap((project) => project.techStack))
].sort()

export const projectYear = (project: Project) =>
  new Date(project.date).getFullYear()
