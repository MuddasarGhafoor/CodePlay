"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { PLAY_DEMO } from "@/components/CoverMedia"

interface ProjectActionsProps {
  video?: boolean
  liveUrl?: string
  githubUrl?: string
}

interface Action {
  key: string
  label: string
  icon: string
  href?: string
}

/* the same 50px circles and 8px gaps as the theme and menu buttons */
const SIZE = 50
const GAP = 8
const EDGE = 12
/* kept free on the left: for the theme button and the opened menu when the
   buttons show their names, and for the two closed buttons when only icons
   show (those fold out of the way while the menu is open, see the css) */
const ROOM_FOR_NAMES = 290
const ROOM_FOR_ICONS = 140
/* how far the page scrolls before the buttons fold into a stack */
const THRESHOLD = 8
/* the longest fold: three buttons, each starting a little after the last */
const SETTLE_MS = 900

type Mode = "labels" | "icons" | "stack"

/* the demo, live site and source links, floating at the top right.
   at the top of the page they sit in a row with their names; once the page
   scrolls, the right one shrinks to its icon and the others follow one by one,
   folding into a column under it, like the menu button opposite */
export default function ProjectActions({ video, liveUrl, githubUrl }: ProjectActionsProps) {
  const actions: Action[] = []
  if (video) actions.push({ key: "video", label: "Watch demo", icon: "fa-solid fa-play" })
  if (liveUrl) actions.push({ key: "live", label: "Live demo", icon: "fa-solid fa-globe", href: liveUrl })
  if (githubUrl) actions.push({ key: "source", label: "Source code", icon: "fa-brands fa-github", href: githubUrl })

  const [scrolled, setScrolled] = useState(false)
  const [moving, setMoving] = useState(false)
  const [mode, setMode] = useState<Mode>("labels")
  const [ready, setReady] = useState(false)
  const groupRef = useRef<HTMLDivElement>(null)

  /* each button's place in the row depends on the names to its right, so it
     is measured here; this also picks names, icons only, or a stack straight
     away when the screen is too narrow for a row */
  useEffect(() => {
    const group = groupRef.current
    if (!group) return
    const buttons = [...group.querySelectorAll<HTMLElement>(".action-btn")]
    const texts = buttons.map((button) => button.querySelector<HTMLElement>(".action-text"))

    const layout = () => {
      const widths = texts.map((text) => Math.ceil(text?.offsetWidth ?? 0))
      const icons = buttons.length * SIZE + (buttons.length - 1) * GAP
      const named = icons + widths.reduce((sum, width) => sum + width, 0)
      const free = window.innerWidth - EDGE
      const next: Mode =
        named <= free - ROOM_FOR_NAMES ? "labels" : icons <= free - ROOM_FOR_ICONS ? "icons" : "stack"

      /* the last button in the row sits at the edge, the others to its left */
      let x = 0
      for (let i = buttons.length - 1; i >= 0; i--) {
        buttons[i].style.setProperty("--label-w", `${widths[i]}px`)
        buttons[i].style.setProperty("--x", `${x}px`)
        x += SIZE + GAP + (next === "labels" ? widths[i] : 0)
      }
      setMode(next)
    }

    layout()
    /* the names change size once the font loads */
    const observer = new ResizeObserver(layout)
    texts.forEach((text) => text && observer.observe(text))
    window.addEventListener("resize", layout)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", layout)
    }
  }, [])

  useEffect(() => {
    let last = false
    let timer: number | undefined
    let frame = 0

    const onScroll = () => {
      const next = window.scrollY > THRESHOLD
      if (next === last) return
      last = next
      setScrolled(next)
      setMoving(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setMoving(false), SETTLE_MS)
    }

    /* a frame later, so a page opened from a link has been put back at the
       top first; one more frame before the buttons show, so a page that opens
       part way down starts folded instead of folding in front of you */
    frame = requestAnimationFrame(() => {
      last = window.scrollY > THRESHOLD
      setScrolled(last)
      window.addEventListener("scroll", onScroll, { passive: true })
      frame = requestAnimationFrame(() => setReady(true))
    })

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  if (actions.length === 0) return null

  const compact = scrolled || mode === "stack"
  const classes = [
    "project-actions",
    mode === "labels" && "is-labelled",
    compact && "is-compact",
    moving && "is-moving",
    ready && "is-ready",
  ].filter(Boolean)

  const playDemo = () => window.dispatchEvent(new Event(PLAY_DEMO))

  return (
    <div
      ref={groupRef}
      className={classes.join(" ")}
      style={{ "--n": actions.length } as CSSProperties}
    >
      {actions.map((action, at) => {
        /* counted from the right: 0 stays at the corner, the rest stack under it */
        const style = { "--i": actions.length - 1 - at } as CSSProperties
        const inner = (
          <>
            <span className="action-label">
              <span className="action-text">{action.label}</span>
            </span>
            <span className="action-icon" aria-hidden="true">
              <i className={action.icon}></i>
            </span>
          </>
        )

        return action.href ? (
          <a
            key={action.key}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`action-btn is-${action.key}`}
            style={style}
          >
            {inner}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          <button
            key={action.key}
            type="button"
            className={`action-btn is-${action.key}`}
            style={style}
            onClick={playDemo}
          >
            {inner}
          </button>
        )
      })}
    </div>
  )
}
