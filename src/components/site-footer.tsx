import { cacheLife } from "next/cache";
import { site } from "@/lib/site";
import { SocialLinks } from "./social-links";

// Cached so the page can be prerendered; the year refreshes on each deploy.
async function buildYear() {
  "use cache";
  cacheLife("max"); // without this, every page would be rebuilt every 15 minutes
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await buildYear();
  return (
    <footer className="mt-8 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {year} {site.name}. Built with Next.js.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
