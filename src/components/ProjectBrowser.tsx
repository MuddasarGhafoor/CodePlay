"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import Dropdown, { type DropdownOption } from "@/components/Dropdown"
import TechIcon, { brandStyle } from "@/components/TechIcon"
import { projects, categories, techStack, projectYear, type Project } from "@/lib"

const ALL = "all"
/* a card shows up to this many tech icons; past it, one less and a "+N" */
const ICONS_SHOWN = 6

const sorts = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "title", label: "Title A–Z" },
]

interface Filters {
  query: string
  category: string
  tech: string
  sort: string
}

/* reads the filters from the address, ignoring anything that isn't a real option */
const readFilters = (search: string): Filters => {
  const params = new URLSearchParams(search)
  const pick = (key: string, allowed: string[], fallback: string) => {
    const value = params.get(key)
    return value && allowed.includes(value) ? value : fallback
  }

  return {
    query: params.get("q") ?? "",
    category: pick("category", categories, ALL),
    tech: pick("tech", techStack, ALL),
    sort: pick("sort", sorts.map((sort) => sort.value), sorts[0].value),
  }
}

/* every word typed has to appear somewhere in the project */
const matchesQuery = (project: Project, words: string[]) => {
  const text = [project.title, project.shortDescription, project.category, ...project.techStack]
    .join(" ")
    .toLowerCase()
  return words.every((word) => text.includes(word))
}

const inCategory = (project: Project, value: string) => value === ALL || project.category === value
const usesTech = (project: Project, value: string) => value === ALL || project.techStack.includes(value)

const countLabel = (n: number) => `${n} ${n === 1 ? "project" : "projects"}`

/* the projects page body. the filters live in the address bar, so a shared link
   or the back button brings the same view back */
export function ProjectBrowserFromUrl() {
  const params = useSearchParams()
  return <ProjectBrowser initial={params.toString()} syncUrl />
}

export default function ProjectBrowser({ initial = "", syncUrl = false }: { initial?: string; syncUrl?: boolean }) {
  const [filters, setFilters] = useState<Filters>(() => readFilters(initial))
  const searchRef = useRef<HTMLInputElement>(null)
  const { query, category, tech, sort } = filters

  const update = (changes: Partial<Filters>) => setFilters((current) => ({ ...current, ...changes }))
  const clearAll = () => setFilters((current) => ({ ...readFilters(""), sort: current.sort }))

  /* the address follows the filters; replaceState keeps typing out of the history */
  useEffect(() => {
    if (!syncUrl) return

    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (category !== ALL) params.set("category", category)
    if (tech !== ALL) params.set("tech", tech)
    if (sort !== sorts[0].value) params.set("sort", sort)

    const search = params.toString() ? `?${params}` : ""
    if (search !== window.location.search) {
      window.history.replaceState(null, "", `${window.location.pathname}${search}`)
    }
  }, [syncUrl, query, category, tech, sort])

  /* "/" jumps to the search box from anywhere on the page */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return
      const target = e.target as HTMLElement
      if (target.closest("input, textarea, select, [contenteditable='true']")) return
      e.preventDefault()
      searchRef.current?.focus()
    }

    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [])

  const words = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query])
  const searched = useMemo(() => projects.filter((project) => matchesQuery(project, words)), [words])

  /* each option's count is what that choice would show with the other filters kept */
  const categoryOptions: DropdownOption[] = [ALL, ...categories].map((value) => ({
    value,
    label: value === ALL ? "All categories" : value,
    count: searched.filter((project) => inCategory(project, value) && usesTech(project, tech)).length,
  }))

  const techOptions: DropdownOption[] = [ALL, ...techStack].map((value) => ({
    value,
    label: value === ALL ? "All tech" : value,
    icon: value === ALL ? undefined : <TechIcon name={value} />,
    count: searched.filter((project) => usesTech(project, value) && inCategory(project, category)).length,
  }))

  const results = useMemo(() => {
    const found = searched.filter((project) => inCategory(project, category) && usesTech(project, tech))

    if (sort === "oldest") return found.reverse()
    if (sort === "title") return [...found].sort((a, b) => a.title.localeCompare(b.title))
    return found
  }, [searched, category, tech, sort])

  const filtering = words.length > 0 || category !== ALL || tech !== ALL

  return (
    <div className="project-page">
      <header className="projects-header">
        <span className="projects-eyebrow">Portfolio</span>
        <h1 className="projects-title">Projects</h1>
        <p className="projects-intro">
          My major projects, from full web apps to mobile apps, each with screenshots, the tech behind it and how it works.
        </p>
        <ul className="projects-stats">
          <li><strong>{projects.length}</strong> projects</li>
          <li><strong>{categories.length}</strong> categories</li>
          <li><strong>{techStack.length}</strong> technologies</li>
        </ul>
      </header>

      <div className="filter-bar" role="search">
        <div className="search-field">
          <i className="fa-solid fa-magnifying-glass search-icon" aria-hidden="true"></i>
          <input
            ref={searchRef}
            type="search"
            className="search-box"
            placeholder="Search projects…"
            aria-label="Search projects by title, description, category or tech"
            value={query}
            onChange={(e) => update({ query: e.target.value })}
            onKeyDown={(e) => {
              if (e.key !== "Escape") return
              if (query) update({ query: "" })
              else searchRef.current?.blur()
            }}
          />
          {query ? (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => {
                update({ query: "" })
                searchRef.current?.focus()
              }}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          ) : (
            <kbd className="search-key" aria-hidden="true">/</kbd>
          )}
        </div>

        <Dropdown
          label="Category"
          options={categoryOptions}
          value={category}
          onChange={(value) => update({ category: value })}
        />

        <Dropdown
          label="Tech"
          options={techOptions}
          value={tech}
          onChange={(value) => update({ tech: value })}
          align="end"
          className="tech-dropdown"
        />

        <Dropdown
          label="Sort"
          prefix="Sort:"
          options={sorts}
          value={sort}
          onChange={(value) => update({ sort: value })}
          align="end"
          className="sort-dropdown"
        />
      </div>

      <div className="results-bar">
        <p className="results-count" aria-live="polite">
          {filtering ? (
            <>Showing <strong>{results.length}</strong> of {countLabel(projects.length)}</>
          ) : (
            <>Showing all <strong>{projects.length}</strong> projects</>
          )}
        </p>

        {filtering && (
          <button type="button" className="clear-filters" onClick={clearAll}>
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <h2>No projects found</h2>
          <p>
            {words.length > 0 ? <>Nothing matches &ldquo;{query.trim()}&rdquo;</> : "Nothing matches these filters"}
            {" "}yet. Try another word, or clear the filters.
          </p>
          <button type="button" className="clear-filters-btn" onClick={clearAll}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {results.map((project) => (
            <ProjectCard key={project.id} project={project} tech={tech} />
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, tech }: { project: Project; tech: string }) {
  const router = useRouter()
  const href = `/projects/${project.slug}`

  /* the tech being filtered by moves to the front, so it's always among the icons shown */
  const tags = [...project.techStack].sort((a, b) => Number(b === tech) - Number(a === tech))
  const shown = tags.length <= ICONS_SHOWN ? tags : tags.slice(0, ICONS_SHOWN - 1)
  const rest = tags.slice(shown.length)

  return (
    <article className="project-card">
      <div className="project-img">
        <Image
          src={project.heroImage}
          alt=""
          fill
          sizes="(max-width: 768px) 92vw, 360px"
          className="project-image"
        />
      </div>

      <div className="project-body">
        <span className="project-meta">
          {project.category}
          <span className="meta-sep" aria-hidden="true">·</span>
          {projectYear(project)}
        </span>
        <h2 className="project-title">
          {/* this link stretches over the whole card */}
          <Link href={href} className="project-link">
            {project.title}
          </Link>
        </h2>
        <p className="project-desc">{project.shortDescription}</p>
      </div>

      {/* sits above the card's link so each icon can show its name on hover;
          a click here still opens the project */}
      <ul className="project-tags" aria-label="Built with" onClick={() => router.push(href)}>
        {shown.map((tag) => (
          <li key={tag} className={`tech-icon ${tag === tech ? "is-match" : ""}`} data-tip={tag} {...brandStyle(tag)}>
            <TechIcon name={tag} />
            <span className="visually-hidden">{tag}</span>
          </li>
        ))}
        {rest.length > 0 && (
          <li className="tech-icon tech-more" data-tip={rest.join(", ")}>
            <span aria-hidden="true">+{rest.length}</span>
            <span className="visually-hidden">and {rest.join(", ")}</span>
          </li>
        )}
      </ul>

      <div className="project-foot">
        {/* only the links a project has; none at all leaves just the button */}
        <div className="card-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon"
              data-tip="Source code"
              aria-label={`Source code of ${project.title} on GitHub (opens in a new tab)`}
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-icon"
              data-tip="Live demo"
              aria-label={`Live demo of ${project.title} (opens in a new tab)`}
            >
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
          )}
        </div>

        <span className="view-btn" aria-hidden="true">
          View project <i className="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    </article>
  )
}
