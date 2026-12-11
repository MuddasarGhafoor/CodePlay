"use client"

import { useId, useState } from "react"
import Image from "next/image"
import RichText from "@/components/RichText"
import Lightbox from "@/components/Lightbox"
import type { ProjectDetailSection } from "@/lib"

/* "How it works": one row per screen, the screenshot and its write up side by
   side, swapping sides every row. the screenshots open in the lightbox.
   the rows start hidden; the title between the two rules shows and hides them */
export default function Walkthrough({ sections, title }: { sections: ProjectDetailSection[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const [shown, setShown] = useState(false)
  const panelId = useId()
  const images = sections.map((section) => ({ src: section.screenshot, caption: section.screenTitle }))

  return (
    <>
      <h2 className="detail-rule walk-heading">
        <button
          type="button"
          className="walk-toggle"
          aria-expanded={shown}
          aria-controls={panelId}
          onClick={() => setShown((value) => !value)}
        >
          How it works
          <i className="fa-solid fa-chevron-down walk-chevron" aria-hidden="true"></i>
        </button>
      </h2>

      {/* closed, the rows are out of reach of the keyboard and screen readers too */}
      <div id={panelId} className={`walk-panel ${shown ? "is-open" : ""}`} inert={!shown}>
        <div className="walk-panel-inner">
          <ol className="walkthrough">
            {sections.map((section, i) => (
              <li key={section.id} className="walk-row">
                <button
                  type="button"
                  className="walk-media"
                  onClick={() => setOpen(i)}
                  aria-label={`${section.screenTitle} screenshot, view larger`}
                >
                  <Image
                    src={section.screenshot}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 92vw, 550px"
                    className="walk-image"
                  />
                  <span className="shot-zoom" aria-hidden="true">
                    <i className="fa-solid fa-expand"></i>
                  </span>
                </button>

                <div className="walk-text">
                  <span className="walk-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="walk-title">{section.screenTitle}</h3>
                  <RichText blocks={section.blocks} idPrefix={section.id} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Lightbox images={images} index={open} onChange={setOpen} label={`${title}, how it works`} />
    </>
  )
}
