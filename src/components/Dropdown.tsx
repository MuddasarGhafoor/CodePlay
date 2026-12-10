"use client"

import { useEffect, useRef, useState } from "react"

interface DropdownProps {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  /* filters need a reset entry, a jump list does not */
  showAllOption?: boolean
}

export default function Dropdown({
  label,
  options,
  value,
  onChange,
  showAllOption = true,
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  /* close when clicking anywhere else, or on escape */
  useEffect(() => {
    if (!open) return

    const handleClick = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKey)

    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [open])

  const select = (option: string) => {
    onChange(option)
    setOpen(false)
  }

  return (
    <div className={`dropdown ${open ? "is-open" : ""}`} ref={boxRef}>
      <button
        type="button"
        className="dropdown-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={value === "all" ? "dropdown-placeholder" : ""}>
          {value === "all" ? label : value}
        </span>
        <i className="fa-solid fa-chevron-down"></i>
      </button>

      {open && (
        <ul className="dropdown-list" role="listbox">
          {showAllOption && (
            <li>
              <button
                type="button"
                className={`dropdown-option ${value === "all" ? "is-active" : ""}`}
                onClick={() => select("all")}
                role="option"
                aria-selected={value === "all"}
              >
                {label}
              </button>
            </li>
          )}

          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                className={`dropdown-option ${value === option ? "is-active" : ""}`}
                onClick={() => select(option)}
                role="option"
                aria-selected={value === option}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
