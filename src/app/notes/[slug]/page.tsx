import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TagList } from "@/components/tag-list";
import { getNote, getNoteSlugs } from "@/lib/content";
import { formatIsoDate } from "@/lib/format";

// With Cache Components the list can't be empty, so while every note is a
// draft the build gets one placeholder slug, which renders a 404.
const PLACEHOLDER = "__no-notes__";

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({
  params,
}: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getNote(slug);
  if (!entry) return {};
  return {
    title: entry.note.title,
    description: entry.note.summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { type: "article", publishedTime: entry.note.date },
  };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const entry = await getNote(slug);
  if (!entry) notFound();
  const { note, Body } = entry;

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12 pb-8 sm:px-8 sm:pt-16">
      <Link href="/notes" className="font-mono text-sm text-muted transition-colors hover:text-accent">
        <span aria-hidden>←</span> All notes
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="mb-3 flex items-center gap-3 font-mono text-sm text-muted">
          <time dateTime={note.date}>{formatIsoDate(note.date)}</time>
          {note.draft && (
            <span className="rounded border border-amber-400/60 px-1.5 py-0.5 text-xs text-amber-200">
              Draft · dev only
            </span>
          )}
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{note.title}</h1>
        <p className="mt-4 text-lg leading-8 text-text/90">{note.summary}</p>
        {note.tags.length > 0 && (
          <div className="mt-6">
            <TagList tags={note.tags} label="Topics" />
          </div>
        )}
      </header>

      <div className="mt-4">
        <Body />
      </div>
    </article>
  );
}
