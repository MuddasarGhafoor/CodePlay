import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import RichText from "@/components/RichText";
import VideoDialog from "@/components/VideoDialog";
import ProjectAccordion from "@/components/ProjectAccordion";
import { projects, projectYear } from "@/lib";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: `${project.title} | CODEPLAY`,
    description: project.tagline || project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className="single-project-root">
      {/* ________ Top bar ________ */}
      <div className="single-project-top-header">
        <Link href="/projects" className="single-project-back-link">
          <i className="fas fa-arrow-left"></i>
          Back to Projects
        </Link>

        <div className="single-project-actions">
          {project.demoVideo && (
            <VideoDialog src={project.demoVideo} title={project.title} />
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="single-project-action-btn live-demo"
            >
              <i className="fa-solid fa-arrow-right"></i>
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="single-project-action-btn github-link"
            >
              <i className="fab fa-github"></i>
              View Source
            </a>
          )}
        </div>
      </div>

      {/* ________ Title ________ */}
      <section className="single-project-hero">
        <span className="single-project-meta">
          {project.category} <span className="meta-sep">/</span>{" "}
          {projectYear(project)}
          {project.role && (
            <>
              {" "}
              <span className="meta-sep">/</span> {project.role}
            </>
          )}
        </span>

        <h1 className="single-project-title">{project.title}</h1>

        <p className="single-project-subtitle">
          {project.tagline || project.shortDescription}
        </p>
      </section>

      {/* ________ Cover ________ */}
      <div className="single-project-cover">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          sizes="(max-width: 1200px) 95vw, 1100px"
          className="single-project-cover-image"
          priority
        />
      </div>

      {/* ________ Problem and solution ________ */}
      {(project.problem || project.solution) && (
        <div className="project-split">
          {project.problem && (
            <article className="project-panel problem">
              <span className="panel-label">The Problem</span>
              <h2 className="panel-heading">What they needed</h2>
              <RichText blocks={project.problem} idPrefix="problem" />
            </article>
          )}

          {project.solution && (
            <article className="project-panel solution">
              <span className="panel-label">The Solution</span>
              <h2 className="panel-heading">What I delivered</h2>
              <RichText blocks={project.solution} idPrefix="solution" />
            </article>
          )}
        </div>
      )}

      {/* ________ Overview ________ */}
      {project.overview && (
        <section className="project-section">
          <h2 className="section-heading">Project Overview</h2>
          <div className="section-body">
            <RichText blocks={project.overview} idPrefix="overview" />
          </div>
        </section>
      )}

      {/* ________ Key metrics ________ */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="project-section">
          <h2 className="section-heading">Key Metrics</h2>
          <div className="metric-row">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ________ Tech stack ________ */}
      <section className="project-section">
        <h2 className="section-heading">Tech Stack</h2>
        <div className="tech-stack">
          {project.techStack.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* ________ Deliverables ________ */}
      {project.deliverables && project.deliverables.length > 0 && (
        <section className="project-section">
          <h2 className="section-heading">Deliverables</h2>
          <div className="deliverable-grid">
            {project.deliverables.map((item) => (
              <div key={item.title} className="deliverable-card">
                <i className="fa-solid fa-check deliverable-icon"></i>
                <div>
                  <h3 className="deliverable-title">{item.title}</h3>
                  {item.description && (
                    <p className="deliverable-desc">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ________ Screenshots ________ */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="project-section">
          <h2 className="section-heading">Screenshots</h2>
          <div className="shot-row">
            {project.gallery.map((shot, i) => (
              <figure key={`${shot.src}-${i}`} className="shot">
                <div className="shot-frame">
                  <Image
                    src={shot.src}
                    alt={shot.caption || `${project.title} screenshot ${i + 1}`}
                    fill
                    sizes="320px"
                    className="shot-image"
                  />
                </div>
                {shot.caption && (
                  <figcaption className="shot-caption">{shot.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ________ Walkthrough ________ */}
      {project.sections.length > 0 && (
        <>
          <hr className="project-separator" />

          <section className="project-section">
            <h2 className="section-heading">How It Works</h2>
            <ProjectAccordion sections={project.sections} />
          </section>
        </>
      )}

      <div className="single-project-cta-area">
        <Link href="/projects" className="portfolio-link">
          <i className="fas fa-arrow-left"></i>
          More Projects
        </Link>
      </div>
    </div>
  );
}
