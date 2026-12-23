"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { routes } from "../seo";
export default function Navigation({ footer = false }: { footer?: boolean }) {
  const path = usePathname();
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = Object.entries(routes)
    .filter(([href]) => href !== "/configurador")
    .map(([href, [title]]) => (
      <Link
        key={href}
        href={href}
        aria-current={path === href ? "page" : undefined}
        onClick={() => toggle(false)}
      >
        {title}
      </Link>
    ));
  if (footer) return <nav aria-label="Pie de página">{links}</nav>;
  return (
    <div
      className="navigation"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <button
        className="menu"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="links"
        ref={trigger}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="links" data-open={open} aria-label="Principal">
        {links}
      </nav>
    </div>
  );
}
