"use client"

import { useEffect, useState } from "react"

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const page = document.documentElement
      const scrollable = page.scrollHeight > page.clientHeight + 50

      /* only worth showing once the top of the page is out of reach */
      setVisible(scrollable && page.scrollTop > 300)
    }

    update()
    window.addEventListener("resize", update)
    window.addEventListener("scroll", update, { passive: true })

    /* searching a page changes its height without firing scroll or resize */
    const observer = new ResizeObserver(update)
    observer.observe(document.body)

    return () => {
      window.removeEventListener("resize", update)
      window.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [])

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? "is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <i className="fa-solid fa-arrow-up"></i>
    </button>
  )
}
