// app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const renderRichText = (nodes: any[], keyPrefix: string) => {
    return nodes.map((node, i) => {
      const key = `${keyPrefix}-${i}`;

      switch (node.type) {
        case "text":
          return (
            <span key={key}>
              {node.value}
            </span>
          );

        case "bold":
          return (
            <strong key={key} className="single-project-rich-bold">
              {node.value}
            </strong>
          );

        case "highlight":
          return (
            <span key={key} className="single-project-rich-highlight">
              {node.value}
            </span>
          );

        case "link":
          return (
            <a
              key={key}
              href={node.href}
              target={node.external ? "_blank" : "_self"}
              rel={node.external ? "noopener noreferrer" : undefined}
              className="single-project-rich-link"
            >
              {node.value}
            </a>
          );

        default:
          return null;
      }
    });
  };

  const renderBlocks = (blocks: any[], sectionKey: string) => {
    return blocks.map((block, i) => {
      const blockKey = `${sectionKey}-block-${i}`;

      switch (block.type) {
        case "paragraph":
          return (
            <p key={blockKey} className="single-project-paragraph">
              {renderRichText(block.content, blockKey)}
            </p>
          );

        case "list":
          return (
            <ul
              key={blockKey}
              className={`single-project-list ${block.ordered ? "ordered" : "unordered"
                }`}
            >
              {block.items.map((item: any[], idx: number) => (
                <li key={`${blockKey}-item-${idx}`}>
                  {renderRichText(item, `${blockKey}-item-${idx}`)}
                </li>
              ))}
            </ul>
          );

        case "linkBlock":
          return (
            <div key={blockKey} className="single-project-link-block">
              <a
                href={block.href}
                target={block.external ? "_blank" : "_self"}
                rel={block.external ? "noopener noreferrer" : undefined}
                className="single-project-link-block-anchor"
              >
                {block.label}
              </a>
            </div>
          );

        case "callout":
          return (
            <div
              key={blockKey}
              className={`single-project-callout single-project-callout-${block.variant || "info"}`}
            >
              {renderRichText(block.content, blockKey)}
            </div>
          );

        default:
          return null;
      }
    });
  };

  return (
    <div className="single-project-root">
      <div className="single-project-top-header">
        {/* Back link */}
        <div className="single-project-back-area">
          <Link
            href="/projects"
            className="single-project-back-link"
          >
            <i className="fas fa-arrow-left"></i>
            Back to Projects
          </Link>
        </div>

        {/* Links */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="single-project-actions">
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
        )}
      </div>

      {/* Hero Section */}
      <section className="single-project-hero">
        <h1 className="single-project-title">
          {project.title}
        </h1>

        <p className="single-project-subtitle">
          {project.longDescription || project.shortDescription}
        </p>

        <div className="single-project-tech-row">
          {project.techStack.map((tag) => (
            <span key={tag} className="single-project-tech-pill">
              {tag}
            </span>
          ))}
        </div>

        {project.heroImage && (
          <div className="single-project-hero-image-frame">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="single-project-hero-image"
              priority
            />
          </div>
        )}
      </section>

      {/* Detailed Sections */}
      <div className="single-project-sections">
        {project.sections.map((section, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <article
              key={section.id}
              className={`single-project-block ${isLeft
                ? "single-project-layout-image-first"
                : "single-project-layout-content-first"
                }`}
            >
              <div className="single-project-block-text">
                <h2 className="single-project-block-heading">
                  {section.screenTitle}
                </h2>

                <div className="single-project-block-desc">
                  {renderBlocks(section.blocks, section.id)}
                </div>
              </div>

              <div className="single-project-block-media">
                <Image
                  src={section.screenshot}
                  alt={section.screenTitle}
                  fill
                  className="single-project-block-image"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Final CTA */}
      <div className="single-project-cta-area">
        <Link
          href="/projects"
          className="portfolio-link single-project-cta-link"
        >
          <i className="fas fa-arrow-left"></i>
          More Projects
        </Link>
      </div>
    </div>
  );
}
