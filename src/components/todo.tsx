import type { ReactNode } from "react";

// Marks content still to be written. Visible in `npm run dev`, renders
// nothing in a production build, so placeholder text never ships.
export function Todo({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="my-4 rounded-lg border border-dashed border-amber-400/60 bg-amber-400/10 px-4 py-3 font-mono text-sm text-amber-200">
      TODO: {children}
    </div>
  );
}
