"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "HOME", href: "/" },
    { name: "MINIWEB", href: "/miniweb" },
    { name: "PROJECTS", href: "/projects" },
  ];

  return (
    <nav className="navbar">
      <ul className="navlist">
        {menuItems.map((item) => (
          <li
            key={item.href}
            className={pathname === item.href ? "active" : ""}
          >
            <Link href={item.href}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
