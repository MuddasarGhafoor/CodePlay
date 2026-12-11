import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import RichText from "@/components/RichText"
import TechIcon, { brandStyle } from "@/components/TechIcon"
import CoverMedia from "@/components/CoverMedia"
import ProjectActions from "@/components/ProjectActions"
import ScreenshotGrid from "@/components/ScreenshotGrid"
import Walkthrough from "@/components/Walkthrough"
import { CONTACT_URL, projects, projectYear, type Project } from "@/lib"
import type { CSSProperties } from "react"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

const STATUS: Record<NonNullable<Project["status"]>, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  archived: "Archived",
}

/* up to four feature cards to a row, picking three where that leaves no card on its own */
const featureColumns = (count: number) => {
  if (count <= 4) return Math.max(count, 1)
  return count % 4 === 0 || count % 4 === 3 ? 4 : 3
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
      {/* the way back, under the theme button; its name slides out on hover */}
      <Link href="/projects" className="back-btn">
        <span className="back-icon" aria-hidden="true">
          <i className="fa-solid fa-arrow-left"></i>
        </span>
        <span className="back-label">
          <span className="back-text">All projects</span>
        </span>
      </Link>

      {/* the demo, live site and source links, floating at the top right */}
      <ProjectActions video={Boolean(project.demoVideo)} liveUrl={project.liveUrl} githubUrl={project.githubUrl} />

      {/* ________ Title, description and tech stack ________ */}
      <header className="page-header detail-header">
        <span className="page-eyebrow">Case study</span>
        <h1 className="page-title">{project.title}</h1>

        {/* the full description; the short one is for the project cards */}
        {project.overview ? (
          <div className="page-intro detail-overview">
            <RichText blocks={project.overview} idPrefix="overview" />
          </div>
        ) : (
          <p className="page-intro">{project.tagline || project.shortDescription}</p>
        )}

        {/* round logos, like the cards; each widens on hover to show its name */}
        {project.techStack.length > 0 && (
          <ul className="stack-list" aria-label="Tech stack">
            {project.techStack.map((tech) => (
              <li key={tech} className="stack-chip" {...brandStyle(tech)}>
                <TechIcon name={tech} />
                <span className="stack-name">{tech}</span>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* ________ Numbers, cover and facts ________ */}
      {metrics.length > 0 && (
        <ul className="detail-bar detail-metrics" aria-label="Key numbers">
          {metrics.map((metric) => (
            <li key={metric.label}>
              <strong className="metric-value">{metric.value}</strong>
              <span className="metric-label">{metric.label}</span>
            </li>
          ))}
        </ul>
      )}

      <CoverMedia image={project.heroImage} title={project.title} video={project.demoVideo} />

      <dl className="detail-bar detail-facts">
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
          <ul className="feature-grid" style={{ "--cols": featureColumns(features.length) } as CSSProperties}>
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
          <Walkthrough sections={project.sections} title={project.title} />
        </section>
      )}

      {/* ________ Get in touch ________ */}
      <section className="detail-cta" aria-labelledby="cta-title">
        <div className="cta-text">
          <span className="cta-eyebrow">Liked this project?</span>
          <h2 id="cta-title" className="cta-title">
            Let&apos;s build something like it for you.
          </h2>
          <p className="cta-line">I design and build web, mobile and desktop apps, from first idea to launch.</p>
        </div>
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="cta-btn">
          Get in touch
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </section>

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

      {/* the way back to the full list, between two fading rules */}
      <div className="detail-rule detail-end">
        <Link href="/projects" className="detail-all">
          <i className="fa-solid fa-grip detail-all-grid" aria-hidden="true"></i>
          View all projects
          <i className="fa-solid fa-arrow-right detail-all-arrow" aria-hidden="true"></i>
        </Link>
      </div>
    </article>
  )
}
