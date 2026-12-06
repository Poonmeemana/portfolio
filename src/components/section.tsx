import type { ReactNode } from "react";

// A home-page section with a consistent heading and width.
export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      {eyebrow && (
        <p className="mb-2 font-mono text-sm text-accent">{eyebrow}</p>
      )}
      <h2
        id={`${id}-title`}
        className="mb-10 font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
