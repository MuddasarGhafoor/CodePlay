"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import Dropdown from "@/components/Dropdown"
import { projects, categories, techStack, projectYear } from "@/lib"

export default function Projects() {
  const [query, setQuery] = useState("")
  const [tech, setTech] = useState("all")
  const [category, setCategory] = useState("all")

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()

    return projects.filter((project) => {
      if (tech !== "all" && !project.techStack.includes(tech)) return false
      if (category !== "all" && project.category !== category) return false
      if (!search) return true

      return [
        project.title,
        project.shortDescription,
        project.category,
        ...project.techStack,
      ].some((field) => field.toLowerCase().includes(search))
    })
  }, [query, tech, category])

  return (
    <div className="project-page">
      <p className="page-intro">
        A collection of my projects with complete details, including screenshots, descriptions, tech-stack and working.
      </p>

      <div className="filter-bar">
        <input
          type="search"
          className="search-box"
          placeholder="Search by title, description, category or tech..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <Dropdown
          label="All Tech Stack"
          options={techStack}
          value={tech}
          onChange={setTech}
        />

        <Dropdown
          label="All Categories"
          options={categories}
          value={category}
          onChange={setCategory}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="empty-message">No projects match your search.</p>
      ) : (
        <div className="projects-grid">
          {filtered.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-img">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="project-image"
                />
              </div>

              <div className="project-content">
                <span className="project-meta">
                  {project.category} <span className="meta-sep">/</span> {projectYear(project)}
                </span>
                <h2 className="project-title">{project.title}</h2>
                <p className="project-desc">{project.shortDescription}</p>

                <div className="tech-stack">
                  {project.techStack.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>

                <Link href={`/projects/${project.slug}`} className="explore-btn">
                  Explore Project
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
