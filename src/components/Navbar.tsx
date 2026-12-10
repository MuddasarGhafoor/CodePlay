"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* touch screens have no real hover, so they open the bar by tapping only */
const canHover = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  /* set when the cross is used, so hovering does not reopen the bar at once */
  const [held, setHeld] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const menuItems = [
    { name: "HOME", href: "/" },
    { name: "PROJECTS", href: "/projects" },
    { name: "MINIWEB", href: "/miniweb" },
  ];

  /* close when tapping or clicking anywhere else, or on escape */
  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: Event) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setHeld(false);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setHeld(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const toggle = () => {
    if (open) {
      setOpen(false);
      setHeld(true);
    } else {
      setOpen(true);
    }
  };

  return (
    <nav
      className={`navbar ${open ? "is-open" : ""}`}
      ref={navRef}
      onMouseEnter={() => {
        if (canHover() && !held) setOpen(true);
      }}
      onMouseLeave={() => {
        if (canHover()) {
          setOpen(false);
          setHeld(false);
        }
      }}
    >
      <button
        type="button"
        className="nav-toggle"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
      </button>

      <ul className="navlist">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className={pathname === item.href ? "active" : ""}
          >
            <Link
              href={item.href}
              onClick={() => {
                setOpen(false);
                setHeld(false);
              }}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
