import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TagList } from "@/components/tag-list";
import { getNotes } from "@/lib/content";
import { formatIsoDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short technical notes on things I've built and learned.",
  alternates: { canonical: "/notes" },
};

export default async function NotesPage() {
  const notes = await getNotes();
  // No published notes yet: the page (and its header link) stay hidden.
  if (notes.length === 0) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-12 pb-8 sm:px-8 sm:pt-16">
      <p className="mb-2 font-mono text-sm text-accent">Notes</p>
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Things I&apos;ve built and learned
      </h1>

      <ul className="mt-12 flex flex-col gap-4">
        {notes.map((note) => (
          <li key={note.slug}>
            <Link
              href={`/notes/${note.slug}`}
              className="group block rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div className="mb-2 flex items-center gap-3 font-mono text-xs text-muted">
                <time dateTime={note.date}>{formatIsoDate(note.date)}</time>
                {note.draft && (
                  <span className="rounded border border-amber-400/60 px-1.5 py-0.5 text-amber-200">
                    Draft · dev only
                  </span>
                )}
              </div>
              <h2 className="font-display text-xl font-bold group-hover:text-accent">
                {note.title}
              </h2>
              <p className="mt-2 leading-7 text-text/90">{note.summary}</p>
              {note.tags.length > 0 && (
                <div className="mt-4">
                  <TagList tags={note.tags} label="Topics" />
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
