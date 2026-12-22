"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/nav";

/** Disclosure menu for small screens, where the inline nav is hidden. */
type MobileNavProps = {
  items: readonly NavItem[];
  labels: { label: string; openMenu: string; closeMenu: string };
};

export function MobileNav({ items, labels }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((value) => !value)}
        className="tool"
      >
        <svg
          viewBox="0 0 20 20"
          width="20"
          height="20"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 5h16M2 10h16M2 15h16" />}
        </svg>
      </button>

      <nav
        id={menuId}
        aria-label={labels.label}
        hidden={!open}
        className="border-line bg-ground absolute inset-x-0 top-full z-10 border-y px-(--gutter) py-2"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 decoration-2 hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
