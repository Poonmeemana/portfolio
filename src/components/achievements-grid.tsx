import Link from "next/link";
import type { Achievement } from "@/content/schema";
import { getDetailHtml } from "@/lib/detail";
import { Badge } from "./badge";
import { DetailBody } from "./detail-body";
import { PhotoViewer } from "./photo-viewer";
import { ReadMore } from "./read-more";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-10" → "Oct 2025", "2024" → "2024", "2024-03/2024-05" → "Mar – May 2024". */
function formatDate(date: string): string {
  const [from, to] = date.split("/");
  if (to) {
    const [fromYear, fromMonth] = from.split("-");
    const start = to.startsWith(fromYear) ? months[Number(fromMonth) - 1] : formatDate(from);
    return `${start} – ${formatDate(to)}`;
  }
  const [year, month] = date.split("-");
  return month ? `${months[Number(month) - 1]} ${year}` : year;
}

function metaLine(item: Achievement) {
  return [item.organizer, item.scale, item.date && formatDate(item.date)].filter(Boolean).join(" · ");
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h3 className="mb-2 font-display text-xl font-bold text-accent">{title}</h3>
      <ul className="list-disc space-y-1.5 pl-5 leading-7 text-text/90 marker:text-accent">
        {items.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

/** Achievement cards; "Read more" opens the details file, or the role and learnings. */
export function AchievementsGrid({ items }: { items: Achievement[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const detail = getDetailHtml(item.id);
        const meta = metaLine(item);
        const photos = item.image ? [item.image, ...item.images] : item.images;
        return (
          <li
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent/70"
          >
            <PhotoViewer
              photos={photos}
              title={item.title}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="aspect-[16/10]"
            />
            <div className="flex flex-1 flex-col gap-2.5 p-5">
              {item.badge && <Badge>{item.badge}</Badge>}
              <h3 className="font-display text-xl leading-tight font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm leading-5 text-muted">{meta}</p>
              <p className="line-clamp-2 text-sm leading-6 text-text/90">{item.summary}</p>
              <div className="mt-auto pt-3">
                <ReadMore
                  title={item.title}
                  badge={item.badge}
                  meta={meta}
                  cover={
                    <PhotoViewer photos={photos} title={item.title} sizes="52rem" className="aspect-[16/8]" />
                  }
                >
                  {detail ? (
                    <DetailBody html={detail} />
                  ) : (
                    <>
                      <p className="text-lg leading-8 text-text/90">{item.summary}</p>
                      <List title="What I did" items={item.role} />
                      <List title="What I learned" items={item.learned} />
                    </>
                  )}
                  {(item.projectSlug || item.link) && (
                    <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm font-semibold">
                      {item.projectSlug && (
                        <Link
                          href={`/projects#${item.projectSlug}`}
                          className="text-accent hover:text-accent-strong"
                        >
                          See the project <span aria-hidden>→</span>
                        </Link>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:text-accent-strong"
                        >
                          Visit <span aria-hidden>↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  )}
                </ReadMore>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
