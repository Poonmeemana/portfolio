import Link from "next/link";
import { getNotes } from "@/lib/content";
import { nav, site } from "@/lib/site";

export async function SiteHeader() {
  // The Notes link appears once there is a note to read (drafts count in dev).
  const hasNotes = (await getNotes()).length > 0;
  const items = nav.filter((item) => item.href !== "/notes" || hasNotes);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="shrink-0 font-display text-lg font-bold tracking-tight text-text hover:text-accent"
        >
          {site.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="min-w-0">
          {/* On narrow screens the list scrolls sideways rather than wrapping. */}
          <ul className="-mr-2 flex items-center gap-1 overflow-x-auto text-sm [scrollbar-width:none]">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-2.5 py-2 whitespace-nowrap text-muted transition-colors hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
