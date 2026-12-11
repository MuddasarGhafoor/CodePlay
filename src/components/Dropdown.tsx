"use client"

import { useEffect, useId, useRef, useState } from "react"

export interface DropdownOption {
  value: string
  label: string
  /* how many projects this choice would show; dimmed when it is 0 */
  count?: number
}

interface DropdownProps {
  /* read out by screen readers, e.g. "Category" */
  label: string
  options: DropdownOption[]
  value: string
  onChange: (value: string) => void
  /* greyed text before the value, e.g. "Sort:" */
  prefix?: string
  /* "end" lines the list up with the right edge of the button */
  align?: "start" | "end"
  className?: string
}

export default function Dropdown({
  label,
  options,
  value,
  onChange,
  prefix,
  align = "start",
  className = "",
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const id = useId()

  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value))
  const selected = options[selectedIndex]

  /* close when clicking anywhere else */
  useEffect(() => {
    if (!open) return

    const handleClick = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }

    document.addEventListener("pointerdown", handleClick)
    return () => document.removeEventListener("pointerdown", handleClick)
  }, [open])

  /* the open list takes the keyboard, and keeps the highlighted option in view */
  useEffect(() => {
    if (!open) return
    listRef.current?.focus()
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" })
  }, [open, active])

  const openList = () => {
    setActive(selectedIndex)
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  const select = (index: number) => {
    onChange(options[index].value)
    close()
  }

  const handleButtonKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      openList()
    }
  }

  const handleListKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
      PageDown: Math.min(active + 5, last),
      PageUp: Math.max(active - 5, 0),
    }

    if (e.key in moves) {
      e.preventDefault()
      setActive(moves[e.key])
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      select(active)
    } else if (e.key === "Escape") {
      e.preventDefault()
      close()
    } else if (e.key === "Tab") {
      setOpen(false)
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      /* typing a letter jumps to the next option that starts with it */
      const letter = e.key.toLowerCase()
      const order = [...options.keys()].map((i) => (active + 1 + i) % options.length)
      const match = order.find((i) => options[i].label.toLowerCase().startsWith(letter))
      if (match !== undefined) setActive(match)
    }
  }

  return (
    <div
      className={`dropdown ${open ? "is-open" : ""} ${align === "end" ? "align-end" : ""} ${className}`}
      ref={boxRef}
    >
      <button
        ref={buttonRef}
        type="button"
        className="dropdown-btn"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleButtonKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-label={`${label}: ${selected?.label}`}
      >
        <span className="dropdown-value">
          {prefix && <span className="dropdown-prefix">{prefix}</span>}
          <span className={selectedIndex === 0 && !prefix ? "dropdown-placeholder" : ""}>
            {selected?.label}
          </span>
        </span>
        <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          className="dropdown-list"
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-option-${active}`}
          onKeyDown={handleListKey}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              data-index={index}
              role="option"
              aria-selected={option.value === value}
              className={[
                "dropdown-option",
                option.value === value ? "is-selected" : "",
                index === active ? "is-active" : "",
                option.count === 0 ? "is-empty" : "",
              ].join(" ")}
              onPointerEnter={() => setActive(index)}
              onClick={() => select(index)}
            >
              <span className="dropdown-option-label">{option.label}</span>
              {option.count !== undefined && <span className="dropdown-count">{option.count}</span>}
              {option.value === value && <i className="fa-solid fa-check" aria-hidden="true"></i>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
