"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Achievement, AchievementCategory } from "@/content/schema";
import { Media } from "./media";

type Tab = AchievementCategory | "all";

const tabs: { id: Tab; label: string }[] = [
  { id: "tech", label: "Tech" },
  { id: "research", label: "Research" },
  { id: "leadership", label: "Leadership" },
  { id: "community", label: "Community" },
  { id: "all", label: "All" },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-10" → "Oct 2025", "2024" → "2024". */
function formatDate(date: string) {
  const [year, month] = date.split("-");
  return month ? `${months[Number(month) - 1]} ${year}` : year;
}

function Badge({ children }: { children: string }) {
  return (
    <span className="w-fit rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
      {children}
    </span>
  );
}

function Meta({ item }: { item: Achievement }) {
  const parts = [item.organizer, item.scale, item.date && formatDate(item.date)].filter(Boolean);
  return <p className="text-sm leading-6 text-muted">{parts.join(" · ")}</p>;
}

export function AchievementsGrid({ items }: { items: Achievement[] }) {
  const [active, setActive] = useState<Tab>("tech");
  const [open, setOpen] = useState<Achievement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const counts = Object.fromEntries(
    tabs.map((t) => [t.id, t.id === "all" ? items.length : items.filter((i) => i.category === t.id).length]),
  ) as Record<Tab, number>;
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  function openDetails(item: Achievement) {
    setOpen(item);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter achievements"
        className="-mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
      >
        {tabs.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                selected
                  ? "border-accent bg-accent text-bg"
                  : "border-border text-muted hover:border-accent/50 hover:text-text"
              }`}
            >
              {tab.label}
              <span
                aria-hidden
                className={`ml-1.5 font-mono text-xs ${selected ? "text-bg/70" : "text-muted/70"}`}
              >
                {counts[tab.id]}
              </span>
              <span className="sr-only">, {counts[tab.id]} items</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active}`}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const hasDetails = item.role.length > 0 || item.learned.length > 0;
          return (
            <li
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/40"
            >
              <Media
                image={item.image}
                title={item.title}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[16/9]"
              />
              <div className="flex flex-1 flex-col gap-3 p-5">
                {item.badge && <Badge>{item.badge}</Badge>}
                <h3 className="font-display text-lg leading-snug font-bold">{item.title}</h3>
                <Meta item={item} />
                <p className="text-sm leading-6 text-text/90">{item.summary}</p>

                <div className="mt-auto pt-1 text-sm font-medium">
                  {item.projectSlug ? (
                    <a href={`#${item.projectSlug}`} className="text-accent hover:text-accent-strong">
                      See the project <span aria-hidden>↑</span>
                    </a>
                  ) : hasDetails ? (
                    <button
                      type="button"
                      onClick={() => openDetails(item)}
                      aria-haspopup="dialog"
                      className="text-accent hover:text-accent-strong"
                    >
                      Read more <span aria-hidden>→</span>
                      <span className="sr-only">: {item.title}</span>
                    </button>
                  ) : item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-strong"
                    >
                      Visit <span aria-hidden>↗</span>
                      <span className="sr-only">: {item.title} (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      </div>

      {/* Native dialog: traps focus, closes on Escape, returns focus on close. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${baseId}-dialog-title`}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-[min(36rem,calc(100%-2rem))] rounded-2xl border border-border bg-surface p-0 text-text backdrop:bg-bg/80 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex flex-col gap-4 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-3">
                {open.badge && <Badge>{open.badge}</Badge>}
                <h3 id={`${baseId}-dialog-title`} className="font-display text-2xl font-bold leading-tight">
                  {open.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close"
                className="-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-lg text-xl text-muted hover:bg-surface-2 hover:text-text"
              >
                <span aria-hidden>×</span>
              </button>
            </div>
            <Meta item={open} />
            <p className="leading-7 text-text/90">{open.summary}</p>
            {open.role.length > 0 && (
              <section>
                <h4 className="mb-2 font-display font-semibold">What I did</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-text/90">
                  {open.role.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            )}
            {open.learned.length > 0 && (
              <section>
                <h4 className="mb-2 font-display font-semibold">What I learned</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-text/90">
                  {open.learned.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            )}
            {open.link && (
              <a
                href={open.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:text-accent-strong"
              >
                More about this <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
