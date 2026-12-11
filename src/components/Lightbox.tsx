"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export interface LightboxImage {
  src: string
  caption?: string
}

interface LightboxProps {
  images: LightboxImage[]
  /* the image on show, or null when closed */
  index: number | null
  onChange: (index: number | null) => void
  /* read out by screen readers, e.g. "Demo Project screenshots" */
  label: string
}

/* screenshots shown large. built on <dialog>, which keeps the keyboard inside
   it, closes on Escape and hides the page behind from screen readers */
export default function Lightbox({ images, index, onChange, label }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const swipeFrom = useRef<number | null>(null)
  const open = index !== null
  const image = open ? images[index] : null
  const many = images.length > 1

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    /* the page scrolls on the root element, so the lock goes there */
    const opener = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const scrollY = root.scrollTop
    dialog.showModal()
    root.style.overflow = "hidden"

    return () => {
      if (dialog.open) dialog.close()
      root.style.overflow = ""
      if (root.scrollTop !== scrollY) root.scrollTo({ top: scrollY, behavior: "instant" })
      opener?.focus()
    }
  }, [open])

  const step = (by: number) => {
    if (index === null) return
    onChange((index + by + images.length) % images.length)
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={label}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1)
        if (e.key === "ArrowRight") step(1)
      }}
      /* a click on the dark space around the picture closes it */
      onClick={(e) => {
        if ((e.target as HTMLElement).dataset.dismiss !== undefined) onChange(null)
      }}
      /* swipe left or right on a touch screen */
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") swipeFrom.current = e.clientX
      }}
      onPointerUp={(e) => {
        if (swipeFrom.current === null) return
        const moved = e.clientX - swipeFrom.current
        swipeFrom.current = null
        if (many && Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
      }}
      data-dismiss
    >
      {image && (
        <>
          <div className="lightbox-bar">
            <span className="lightbox-count" aria-live="polite">
              {many && `${index! + 1} / ${images.length}`}
            </span>
            <button type="button" className="lightbox-btn" onClick={() => onChange(null)} aria-label="Close">
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>

          <div className="lightbox-stage" data-dismiss>
            {many && (
              <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label="Previous">
                <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
              </button>
            )}

            <figure className="lightbox-figure" data-dismiss>
              <div className="lightbox-frame" data-dismiss>
                <Image
                  key={image.src + index}
                  src={image.src}
                  alt={image.caption ?? ""}
                  fill
                  sizes="(max-width: 1240px) 100vw, 1200px"
                  className="lightbox-image"
                />
              </div>
              {image.caption && <figcaption className="lightbox-caption">{image.caption}</figcaption>}
            </figure>

            {many && (
              <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label="Next">
                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
