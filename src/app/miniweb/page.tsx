"use client"

import { useEffect, useMemo, useState } from "react"
import { miniweb } from "@/lib/data"
import Dropdown from "@/components/Dropdown"
import MiniWebViewer from "@/components/MiniWebViewer"

/* "devicon-html5-plain" reads as "html5" when searching */
const techLabel = (icon: string) =>
  icon.replace("devicon-", "").replace("-plain", "")

export default function Miniweb() {
  const [viewerFolder, setViewerFolder] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [jump, setJump] = useState({ title: "", tick: 0 })
  const [highlight, setHighlight] = useState<number | null>(null)

  const titles = useMemo(() => miniweb.map((web) => web.title), [])

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return miniweb

    return miniweb.filter((web) =>
      [web.title, web.description, ...web.tech.map(techLabel)].some((field) =>
        field.toLowerCase().includes(search)
      )
    )
  }, [query])

  /* the search is cleared first so the chosen card is always on the page */
  const handleJump = (title: string) => {
    setQuery("")
    setJump((prev) => ({ title, tick: prev.tick + 1 }))
  }

  useEffect(() => {
    if (!jump.title) return

    const target = miniweb.find((web) => web.title === jump.title)
    if (!target) return

    document
      .getElementById(`miniweb-${target.id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" })

    /* mark the card while it arrives so it is easy to spot */
    setHighlight(target.id)
    const timer = setTimeout(() => setHighlight(null), 2400)

    return () => clearTimeout(timer)
  }, [jump])

  return (
    <div className="miniweb-page">
      <p className="page-intro">A collection of only 1 page or 1 section website created for learning using simple HTML, CSS and JS.</p>

      <div className="filter-bar">
        <input
          type="search"
          className="search-box"
          placeholder="Search by title, description or tech..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <Dropdown
          label="Jump to Project"
          options={titles}
          value="all"
          onChange={handleJump}
          showAllOption={false}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="empty-message">No mini webs match your search.</p>
      ) : (
        <div className="miniweb-cards">
          {filtered.map((web) => (
            <div
              key={web.id}
              id={`miniweb-${web.id}`}
              className={`miniweb-card ${highlight === web.id ? "is-highlighted" : ""}`}
            >
              <div className="card-img">
                <span className="card-number">#{String(web.id).padStart(2, "0")}</span>
                <img src={web.image} alt={web.title} className="img-box" />
              </div>

              <div className="card-content">
                <h2 className="card-title">{web.title}</h2>
                <p className="card-desc">{web.description}</p>

                <div className="card-footer">
                  <div className="tech-icons">
                    {web.tech.map((icon, index) => (
                      <i key={index} className={icon}></i>
                    ))}
                  </div>

                  <a
                    className="card-view"
                    onClick={() => setViewerFolder(web.folder)}
                  >
                    View
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {viewerFolder && (
        <MiniWebViewer
          folder={viewerFolder}
          onClose={() => setViewerFolder(null)}
        />
      )}
    </div>
  )
}
