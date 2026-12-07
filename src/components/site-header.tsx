import Link from "next/link";
import { Suspense } from "react";
import { nav, site } from "@/lib/site";
import { NavTabs, NavTabsFallback } from "./nav-tabs";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="shrink-0 font-display text-xl font-extrabold tracking-tight text-text hover:text-accent"
        >
          {site.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="flex self-stretch">
          {/* usePathname needs a Suspense boundary under Cache Components. */}
          <Suspense fallback={<NavTabsFallback items={nav} />}>
            <NavTabs items={nav} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
