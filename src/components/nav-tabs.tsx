"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type Item = { label: string; href: string };

function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Tabs without an active state: shown while the current path is unknown. */
export function NavTabsFallback({ items }: { items: readonly Item[] }) {
  return <TabList items={items} pathname={null} />;
}

/** Header tabs (md and up) plus the menu button and dropdown on phones. */
export function NavTabs({ items }: { items: readonly Item[] }) {
  const pathname = usePathname();
  return <TabList items={items} pathname={pathname} />;
}

function TabList({ items, pathname }: { items: readonly Item[]; pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <ul className="hidden items-stretch gap-1 self-stretch text-sm font-semibold md:flex">
        {items.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center px-3.5 transition-colors after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors ${
                  active
                    ? "text-text after:bg-accent"
                    : "text-muted after:bg-transparent hover:text-text"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="md:hidden">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex size-10 items-center justify-center rounded-md text-muted hover:text-text"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <div
          id={panelId}
          hidden={!open}
          className="absolute inset-x-0 top-16 border-b border-border bg-bg shadow-2xl shadow-black/50"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {items.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-2 py-3 font-display text-2xl font-extrabold tracking-tight transition-colors ${
                      active ? "text-accent" : "text-text hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
