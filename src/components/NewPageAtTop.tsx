"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

const samePath = (a: string, b: string) => {
  try {
    return decodeURI(a) === decodeURI(b)
  } catch {
    return a === b
  }
}

/* every page opened from a link starts at the very top.

   on its own Next.js only scrolls the new page's content into view. that
   content starts below the floating buttons, so a page could open part way
   down: still scrolled if you had moved less than the gap above the content,
   or with that gap scrolled out of sight. Back and Forward are left alone,
   so the browser returns you to where you were, and a link to a #section
   still lands on its section */
export default function NewPageAtTop() {
  const pathname = usePathname()
  const lastPath = useRef(pathname)
  /* the page Back or Forward took us to, so only that page change is skipped */
  const historyPath = useRef<string | null>(null)

  useEffect(() => {
    const onHistoryMove = () => {
      historyPath.current = window.location.pathname
    }
    window.addEventListener("popstate", onHistoryMove)
    return () => window.removeEventListener("popstate", onHistoryMove)
  }, [])

  useEffect(() => {
    if (pathname === lastPath.current) return
    lastPath.current = pathname

    const fromHistory =
      historyPath.current !== null && samePath(historyPath.current, pathname)
    historyPath.current = null

    if (fromHistory || window.location.hash) return

    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname])

  return null
}
