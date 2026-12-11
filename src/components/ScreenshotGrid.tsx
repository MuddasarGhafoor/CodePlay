"use client"

import { useState } from "react"
import Image from "next/image"
import Lightbox from "@/components/Lightbox"
import type { ProjectShot } from "@/lib"

interface ScreenshotGridProps {
  shots: ProjectShot[]
  title: string
  /* "tall" for phone screenshots: taller frames, more to a row */
  shape?: "wide" | "tall"
}

export default function ScreenshotGrid({ shots, title, shape = "wide" }: ScreenshotGridProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <ul className={`shot-grid ${shape === "tall" ? "is-tall" : ""}`}>
        {shots.map((shot, i) => {
          const name = shot.caption || `Screenshot ${i + 1}`

          return (
            <li key={`${shot.src}-${i}`}>
              <button type="button" className="shot" onClick={() => setOpen(i)} aria-label={`${name}, view larger`}>
                <span className="shot-frame">
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes={shape === "tall" ? "(max-width: 560px) 46vw, 220px" : "(max-width: 560px) 92vw, (max-width: 900px) 46vw, 370px"}
                    className="shot-image"
                  />
                  <span className="shot-zoom" aria-hidden="true">
                    <i className="fa-solid fa-expand"></i>
                  </span>
                </span>
                {shot.caption && <span className="shot-caption">{shot.caption}</span>}
              </button>
            </li>
          )
        })}
      </ul>

      <Lightbox images={shots} index={open} onChange={setOpen} label={`${title} screenshots`} />
    </>
  )
}
