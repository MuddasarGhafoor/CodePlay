import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib";

export default function Projects() {
  return (
    <div className="project-page">
      <p>
        A collection of my projects with complete details, including screenshots, descriptions, tech-stack and working.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image-wrapper">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="project-image"
              />
            </div>

            <div className="project-content">

              <div className="tech-stack">
                {project.techStack.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="project-title">{project.title}</h2>
              <p className="project-description">{project.shortDescription}</p>

              <Link href={`/projects/${project.slug}`} className="explore-btn">
                <i className="fa-solid fa-arrow-right"></i>
                Explore Project
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}