import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import RichText from "@/components/RichText"
import TechIcon, { brandStyle } from "@/components/TechIcon"
import CoverMedia from "@/components/CoverMedia"
import ScreenshotGrid from "@/components/ScreenshotGrid"
import Walkthrough from "@/components/Walkthrough"
import { projects, projectYear, type Project } from "@/lib"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

const STATUS: Record<NonNullable<Project["status"]>, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  archived: "Archived",
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}

  const description = project.tagline || project.shortDescription
  return {
    title: `${project.title} · CODEPLAY`,
    description,
    /* the cover is the picture shown when the page is shared */
    openGraph: { title: project.title, description, type: "article", images: [project.heroImage] },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  const features = project.features ?? []
  const gallery = project.gallery ?? []
  const metrics = project.metrics ?? []

  /* the sections this project has, for the "On this page" links */
  const contents = [
    { id: "challenge", label: "Challenge", show: Boolean(project.problem || project.solution) },
    { id: "features", label: "Key features", show: features.length > 0 },
    { id: "stack", label: "Tech stack", show: project.techStack.length > 0 },
    { id: "screenshots", label: "Screenshots", show: gallery.length > 0 },
    { id: "how-it-works", label: "How it works", show: project.sections.length > 0 },
  ].filter((section) => section.show)

  /* the projects either side in the grid's order (newest first), wrapping round at the ends */
  const at = projects.indexOf(project)
  const newer = projects[(at - 1 + projects.length) % projects.length]
  const older = projects[(at + 1) % projects.length]
  const neighbours = [
    { project: newer, label: "Previous project", side: "prev" },
    { project: older, label: "Next project", side: "next" },
  ].filter((item, i, all) => item.project !== project && (i === 1 || item.project !== all[1].project))

  return (
    <article className="detail-page">
      <Link href="/projects" className="detail-back">
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        All projects
      </Link>

      {/* ________ Title, intro, numbers and links ________ */}
      <header className="page-header detail-header">
        <span className="page-eyebrow">Case study</span>
        <h1 className="page-title">{project.title}</h1>
        <p className="page-intro detail-lead">{project.tagline || project.shortDescription}</p>

        {project.overview && (
          <div className="detail-overview">
            <RichText blocks={project.overview} idPrefix="overview" />
          </div>
        )}

        {metrics.length > 0 && (
          <ul className="stat-strip" aria-label="Key numbers">
            {metrics.map((metric) => (
              <li key={metric.label}>
                <strong>{metric.value}</strong> {metric.label}
              </li>
            ))}
          </ul>
        )}

        {(project.liveUrl || project.githubUrl) && (
          <div className="detail-actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="detail-btn is-primary">
                Live demo
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="detail-btn">
                <i className="fa-brands fa-github" aria-hidden="true"></i>
                Source code
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* ________ Cover and facts ________ */}
      <CoverMedia image={project.heroImage} title={project.title} video={project.demoVideo} />

      <dl className="detail-facts">
        {project.role && (
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
        )}
        <div>
          <dt>Year</dt>
          <dd>{projectYear(project)}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{project.category}</dd>
        </div>
        {project.status && (
          <div>
            <dt>Status</dt>
            <dd>
              <span className={`status-dot is-${project.status}`} aria-hidden="true"></span>
              {STATUS[project.status]}
            </dd>
          </div>
        )}
      </dl>

      {contents.length > 1 && (
        <nav className="detail-toc" aria-label="On this page">
          <span className="detail-toc-label">On this page</span>
          <ul>
            {contents.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* ________ The challenge and my approach ________ */}
      {(project.problem || project.solution) && (
        <section id="challenge" className="detail-section challenge-grid">
          {project.problem && (
            <div className="challenge-panel is-problem">
              <span className="challenge-icon" aria-hidden="true">
                <i className="fa-solid fa-bullseye"></i>
              </span>
              <h2 className="challenge-title">The challenge</h2>
              <RichText blocks={project.problem} idPrefix="problem" />
            </div>
          )}
          {project.solution && (
            <div className="challenge-panel is-solution">
              <span className="challenge-icon" aria-hidden="true">
                <i className="fa-solid fa-lightbulb"></i>
              </span>
              <h2 className="challenge-title">My approach</h2>
              <RichText blocks={project.solution} idPrefix="solution" />
            </div>
          )}
        </section>
      )}

      {/* ________ Key features ________ */}
      {features.length > 0 && (
        <section id="features" className="detail-section">
          <h2 className="detail-heading">Key features</h2>
          <ul className="feature-grid">
            {features.map((feature) => (
              <li key={feature.title} className="feature-card">
                <span className="feature-icon" aria-hidden="true">
                  <i className={feature.icon ?? "fa-solid fa-check"}></i>
                </span>
                <h3 className="feature-title">{feature.title}</h3>
                {feature.description && <p className="feature-desc">{feature.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ________ Tech stack ________ */}
      {project.techStack.length > 0 && (
        <section id="stack" className="detail-section">
          <h2 className="detail-heading">Tech stack</h2>
          {/* round logos, like the cards; each widens on hover to show its name */}
          <ul className="stack-list">
            {project.techStack.map((tech) => (
              <li key={tech} className="stack-chip" {...brandStyle(tech)}>
                <TechIcon name={tech} />
                <span className="stack-name">{tech}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ________ Screenshots ________ */}
      {gallery.length > 0 && (
        <section id="screenshots" className="detail-section">
          <h2 className="detail-heading">Screenshots</h2>
          <ScreenshotGrid shots={gallery} title={project.title} shape={project.galleryShape} />
        </section>
      )}

      {/* ________ How it works ________ */}
      {project.sections.length > 0 && (
        <section id="how-it-works" className="detail-section">
          <h2 className="detail-heading">How it works</h2>
          <Walkthrough sections={project.sections} title={project.title} />
        </section>
      )}

      {/* ________ The projects either side ________ */}
      {neighbours.length > 0 && (
        <nav className="detail-pager" aria-label="More projects">
          {neighbours.map(({ project: other, label, side }) => (
            <Link key={side} href={`/projects/${other.slug}`} className={`pager-card is-${side}`}>
              <span className="pager-thumb">
                <Image src={other.heroImage} alt="" fill sizes="120px" className="pager-image" />
              </span>
              <span className="pager-text">
                <span className="pager-label">
                  {side === "prev" && <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>}
                  {label}
                  {side === "next" && <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>}
                </span>
                <span className="pager-title">{other.title}</span>
                <span className="pager-meta">
                  {other.category} · {projectYear(other)}
                </span>
              </span>
            </Link>
          ))}
        </nav>
      )}

      <Link href="/projects" className="detail-all">
        View all projects
      </Link>
    </article>
  )
}
