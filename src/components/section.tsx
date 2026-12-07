import Link from "next/link";
import type { ReactNode } from "react";

/** The big title at the top of each tab's page. */
export function PageHeader({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
      <p className="font-mono text-xs tracking-widest text-muted uppercase">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <h1 className="mt-4 font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]">
        {title}
        <span className="text-accent">.</span>
      </h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{intro}</p>}
    </header>
  );
}

/** A titled block within a page: orange heading over a thin rule. */
export function Section({
  id,
  title,
  icon,
  action,
  children,
}: {
  id: string;
  title: string;
  icon?: string;
  action?: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
        <h2
          id={`${id}-title`}
          className="font-display text-2xl font-extrabold tracking-tight text-accent sm:text-3xl"
        >
          {icon && (
            <span aria-hidden className="mr-2.5">
              {icon}
            </span>
          )}
          {title}
        </h2>
        {action && (
          <Link
            href={action.href}
            className="shrink-0 pb-1 text-sm font-semibold text-muted transition-colors hover:text-accent"
          >
            {action.label} <span aria-hidden>→</span>
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
