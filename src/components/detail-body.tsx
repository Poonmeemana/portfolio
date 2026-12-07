/**
 * Renders a details file (already converted to HTML at build time from the
 * owner's own Markdown in src/content/detail). Styled by `.detail` in globals.css.
 */
export function DetailBody({ html }: { html: string }) {
  return <div className="detail" dangerouslySetInnerHTML={{ __html: html }} />;
}
