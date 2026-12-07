import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Element, ElementContent, Root } from "hast";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

// "Read more" details: one Markdown file per card in src/content/detail/,
// named after the project slug or achievement id, written like a GitHub
// README (raw HTML such as <img>, <table>, <video> works too).
//
// Images and videos sit beside the files, in src/content/detail/images/.
// They are copied to public/detail/ (git-ignored) as pages render, so the
// site can serve them; paths starting with "/" point into public/ directly.

const detailDir = path.join(process.cwd(), "src", "content", "detail");
const publicDir = path.join(process.cwd(), "public");
const servedDir = path.join(publicDir, "detail");

class DetailError extends Error {}

/** Copies a file into public/detail/ unless an identical copy is there. */
function serve(absolute: string): string {
  const relative = path.relative(detailDir, absolute);
  const target = path.join(servedDir, relative);
  const source = fs.statSync(absolute);
  const current = fs.existsSync(target) ? fs.statSync(target) : null;
  if (!current || current.size !== source.size || current.mtimeMs < source.mtimeMs) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(absolute, target);
  }
  return encodeURI("/detail/" + relative.split(path.sep).join("/"));
}

/** Turns a src from the Markdown into a URL the site serves, or throws. */
function resolveMedia(raw: string, file: string): string {
  if (/^https?:/.test(raw)) return raw;
  const clean = decodeURI(raw);
  if (clean.startsWith("/")) {
    if (fs.existsSync(path.join(publicDir, clean))) return encodeURI(clean);
    throw new DetailError(`${file}: file not found: ${raw} (looked for public${clean})`);
  }
  const besideFile = path.resolve(detailDir, clean);
  if (besideFile.startsWith(detailDir + path.sep) && fs.existsSync(besideFile)) {
    return serve(besideFile);
  }
  const inPublic = path.join(publicDir, clean.replace(/^\.\//, ""));
  if (fs.existsSync(inPublic)) return encodeURI("/" + clean.replace(/^\.\//, ""));
  throw new DetailError(
    `${file}: file not found: ${raw} (looked in src/content/detail/${clean.replace(/^\.\//, "")})`,
  );
}

/** For "demo.gif" or "demo.mp4", the "demo-poster.jpg" beside it, if any. */
function posterFor(raw: string, file: string): string | undefined {
  const candidate = raw.replace(/\.(gif|mp4|webm)$/i, "-poster.jpg");
  try {
    return resolveMedia(candidate, file);
  } catch {
    return undefined;
  }
}

const isElement = (n: unknown): n is Element =>
  typeof n === "object" && n !== null && (n as Element).type === "element";

function hasMedia(node: Element): boolean {
  let found = false;
  visit(node, "element", (n: Element) => {
    if (n.tagName === "img" || n.tagName === "video") found = true;
  });
  return found;
}

function hasText(node: Element): boolean {
  let found = false;
  visit(node, "text", (n: { value: string }) => {
    if (n.value.trim()) found = true;
  });
  return found;
}

/**
 * README image tables become a gallery: one figure per image, with any title
 * row above and caption row below folded into it. Works for both layouts:
 * title and image in one cell, or a row of titles, a row of images, a row of
 * captions. Tables without images stay tables.
 */
function tableToGallery(table: Element): Element | null {
  const rows: Element[][] = [];
  visit(table, "element", (n: Element) => {
    if (n.tagName === "tr") {
      rows.push(n.children.filter(isElement).filter((c) => c.tagName === "td" || c.tagName === "th"));
    }
  });
  const imageRows = rows.map((cells) => cells.some(hasMedia));
  if (!imageRows.includes(true)) return null;

  type Item = { titles: ElementContent[][]; media: ElementContent[]; captions: ElementContent[][] };
  const items: Item[] = [];
  let pending: Element[] = [];
  let lastRowItems: Item[] = [];

  rows.forEach((cells, r) => {
    if (imageRows[r]) {
      lastRowItems = cells.map((cell, col) => ({
        titles: pending[col] && hasText(pending[col]) ? [pending[col].children] : [],
        media: cell.children,
        captions: [],
      }));
      items.push(...lastRowItems);
      pending = [];
    } else if (imageRows.slice(r + 1).includes(true)) {
      pending = cells; // a title row for the next row of images
    } else {
      cells.forEach((cell, col) => {
        if (lastRowItems[col] && hasText(cell)) lastRowItems[col].captions.push(cell.children);
      });
    }
  });

  const columns = Math.max(...rows.filter((_, r) => imageRows[r]).map((cells) => cells.length));
  const p = (className: string, children: ElementContent[]): Element => ({
    type: "element",
    tagName: "p",
    properties: { className: [className] },
    children,
  });
  return {
    type: "element",
    tagName: "div",
    properties: { className: ["gallery"], dataCols: String(columns) },
    children: items.map((item) => ({
      type: "element",
      tagName: "figure",
      properties: {},
      children: [
        ...item.titles.map((t) => p("gallery-title", t)),
        ...item.media,
        ...item.captions.map((c) => p("gallery-caption", c)),
      ],
    })),
  };
}

/** Tidies README-style HTML for the site and checks every image exists. */
function tidy(file: string) {
  return () => (tree: Root) => {
    // <!-- notes --> left in a file never reach the page.
    visit(tree, "comment", (_node, index, parent) => {
      if (parent && index !== undefined) {
        parent.children.splice(index, 1);
        return index;
      }
    });

    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "table" || !parent || index === undefined) return;
      const gallery = tableToGallery(node);
      if (gallery) parent.children[index] = gallery;
    });

    visit(tree, "element", (node: Element) => {
      const props = node.properties;
      // Layout attributes from GitHub READMEs; the site's CSS handles layout.
      for (const key of ["align", "width", "height", "style"]) delete props[key];

      // The dialog title is an h2, so content headings move down one level.
      const level = /^h([1-5])$/.exec(node.tagName)?.[1];
      if (level) node.tagName = `h${Number(level) + 1}`;

      if (node.tagName === "a" && typeof props.href === "string" && /^https?:/.test(props.href)) {
        props.target = "_blank";
        props.rel = ["noopener", "noreferrer"];
      }

      if (node.tagName === "video") {
        const raw = String(props.src ?? "");
        const label = String(props.ariaLabel ?? props.title ?? "").trim();
        if (!label) throw new DetailError(`${file}: video ${raw} needs aria-label="what it shows"`);
        node.properties = {
          src: raw ? resolveMedia(raw, file) : undefined,
          poster: props.poster ? resolveMedia(String(props.poster), file) : posterFor(raw, file),
          controls: true,
          playsInline: true,
          preload: "metadata",
          ariaLabel: label,
        };
        for (const child of node.children.filter(isElement)) {
          if (child.tagName === "source" && child.properties.src) {
            child.properties.src = resolveMedia(String(child.properties.src), file);
          }
        }
        return;
      }

      if (node.tagName === "img") {
        const raw = String(props.src ?? "");
        const alt = String(props.alt ?? "").trim();
        if (!alt) throw new DetailError(`${file}: image ${raw} needs a description (alt text)`);

        // A GIF with an .mp4 beside it plays as a silent looping video: far smaller.
        if (/\.gif$/i.test(raw)) {
          let mp4: string | null = null;
          try {
            mp4 = resolveMedia(raw.replace(/\.gif$/i, ".mp4"), file);
          } catch {}
          if (mp4) {
            node.tagName = "video";
            node.properties = {
              src: mp4,
              poster: posterFor(raw, file),
              muted: true,
              loop: true,
              playsInline: true,
              controls: true,
              preload: "metadata",
              ariaLabel: alt,
              dataAutoplay: "true",
            };
            return;
          }
        }
        node.properties = { src: resolveMedia(raw, file), alt, loading: "lazy", decoding: "async" };
      }
    });
  };
}

/** The details HTML for a card, or null when no file (or an empty one) exists. */
export function getDetailHtml(id: string): string | null {
  const file = path.join(detailDir, `${id}.md`);
  if (!fs.existsSync(file)) return null;
  const markdown = fs.readFileSync(file, "utf8");
  if (!markdown.trim()) return null;
  return String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeRaw)
      .use(tidy(`src/content/detail/${id}.md`))
      .use(rehypeStringify)
      .processSync(markdown),
  );
}

/** Detail files whose name matches no card: probably a typo. */
export function unmatchedDetailFiles(ids: string[]): string[] {
  if (!fs.existsSync(detailDir)) return [];
  const known = new Set(ids);
  return fs
    .readdirSync(detailDir)
    .filter((f) => f.endsWith(".md") && !known.has(f.replace(/\.md$/, "")));
}
