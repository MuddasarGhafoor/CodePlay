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

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroImage: string;

  techStack: string[];

  sections: ProjectDetailSection[];

  longDescription?: string;

  liveUrl?: string;
  githubUrl?: string;

  year?: number;
  role?: string;
  status?: "completed" | "in-progress" | "archived";
  featured?: boolean;
}

export const projects: Project[] = [
  demoProject,
  sampleWorkspace,
  demoControlPanel,
  showcaseProject
]