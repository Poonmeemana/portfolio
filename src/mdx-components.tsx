import type { MDXComponents } from "mdx/types";
import { Todo } from "@/components/todo";

// Styles for elements written in case studies and notes.
// Required by @next/mdx in the App Router.
const components: MDXComponents = {
  Todo,
  h2: (props) => (
    <h2
      className="mt-12 mb-4 font-display text-2xl font-bold text-text"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-8 mb-3 font-display text-xl font-semibold" {...props} />
  ),
  p: (props) => <p className="my-4 leading-7 text-text/90" {...props} />,
  a: (props) => (
    <a
      className="text-accent underline underline-offset-4 hover:text-accent-strong"
      {...props}
    />
  ),
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-6" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-6" {...props} />,
  code: (props) => (
    <code
      className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-sm text-accent-strong"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-sm [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-text"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-border bg-surface px-4 py-2.5 font-display font-semibold"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-border/60 px-4 py-2.5 align-top text-text/90" {...props} />
  ),
  strong: (props) => <strong className="font-semibold text-text" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-accent pl-4 text-muted"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
