import { fdtms } from "./projects/fdtms";
import { meerPortfolio } from "./projects/meer-portfolio";
import { codeNotebook } from "./projects/code-notebook";
import { furqanPortfolio } from "./projects/furqan-portfolio";
import { portfolioProject } from "./projects/portfolio-project";
import { havePortfolio } from "./projects/have-portfolio";
import { dsaVisuals } from "./projects/dsa-visuals";
import { cuiGrades } from "./projects/cui-grades";
import { pydp } from "./projects/pydp";
import { teamPlanner } from "./projects/team-planner";
import { htmlPortfolios } from "./projects/html-portfolios";
import { codeplay } from "./projects/codeplay";
import { personalPortfolio } from "./projects/personal-portfolio";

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


/* one screen in "How it works"; the rows swap image sides on their own */
export interface ProjectDetailSection {
  id: string;
  screenTitle: string;
  blocks: ContentBlock[];
  screenshot: string;
}

/* a single headline number, shown in the stat strip under the title */
export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectFeature {
  title: string;
  description?: string;
  /* a Font Awesome class, e.g. "fa-solid fa-rocket"; a tick when left out */
  icon?: string;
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

  /* "How it works", one row per screen */
  sections: ProjectDetailSection[];

  /* one line under the title, kept shorter than the card description */
  tagline?: string;

  /* plays in the cover: an mp4 in public/, or a youtube or vimeo embed url */
  demoVideo?: string;

  /* "The challenge" and "My approach" */
  problem?: ContentBlock[];
  solution?: ContentBlock[];
  /* the intro under the title */
  overview?: ContentBlock[];

  metrics?: ProjectMetric[];
  features?: ProjectFeature[];
  gallery?: ProjectShot[];
  /* "tall" for phone screenshots: taller frames, more to a row */
  galleryShape?: "wide" | "tall";

  liveUrl?: string;
  githubUrl?: string;

  role?: string;
  status?: "completed" | "in-progress" | "archived";
}

const allProjects: Project[] = [
  dsaVisuals,
  cuiGrades,
  pydp,
  teamPlanner,
  htmlPortfolios,
  fdtms,
  meerPortfolio,
  codeNotebook,
  furqanPortfolio,
  portfolioProject,
  havePortfolio,
  codeplay,
  personalPortfolio,
]

/* the main portfolio site, and its contact section */
export const PORTFOLIO_URL = "https://muddasar-ali.vercel.app/"
export const CONTACT_URL = `${PORTFOLIO_URL}#contact`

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
