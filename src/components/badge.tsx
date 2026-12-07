/** Outlined orange pill for a result, e.g. "Honorable Mention". */
export function Badge({ children }: { children: string }) {
  return (
    <span className="w-fit rounded-full border border-accent/70 px-2.5 py-0.5 text-xs font-semibold text-accent">
      {children}
    </span>
  );
}
