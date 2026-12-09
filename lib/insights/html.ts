// Turns the CMS's rich-text HTML into clean, safe markup for the article page.
//
// The CMS (a WYSIWYG editor) wraps every run of text in <span>, adds inline
// `text-align: justify` / colour styles, empty <p><br></p> spacers and `rel="doFollow"`.
// We rebuild every tag from an allow-list so only structural markup survives and the
// site's own `.insight-prose` styles decide how it looks.

export type TocItem = { id: string; text: string };

/** Tags kept as-is (attributes are still filtered). <u> is dropped: underlined text reads as a link. */
const ALLOWED = new Set([
  "p", "h2", "h3", "h4", "strong", "b", "em", "i", "s",
  "ul", "ol", "li", "a", "br", "hr", "img", "blockquote",
  "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "code", "pre",
]);
/** Tags dropped together with their content. */
const DROP_WITH_CONTENT = /<(script|style|iframe|object|embed|noscript|template|form)\b[\s\S]*?<\/\1\s*>/gi;
/** The site's old domains: links to an old post open the post here instead. */
const OLD_POST_URL = /^https?:\/\/(?:www\.)?(?:dxg\.agency|dxg-agency\.com|digitalxpgroup\.com)\/(?:post|blog|blogs|insight|insights)\/([a-z0-9-]+)\/?$/i;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " };

export const decodeEntities = (s: string) =>
  s.replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Plain text of an HTML fragment (tags removed, entities decoded, whitespace collapsed). */
export const htmlToText = (html: string) =>
  decodeEntities(html.replace(DROP_WITH_CONTENT, " ").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64) || "section";

function parseAttrs(raw: string) {
  const attrs: Record<string, string> = {};
  for (const m of raw.matchAll(/([a-zA-Z_:][\w:.-]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return attrs;
}

const safeHref = (href: string) => {
  const h = href.trim();
  if (/^(https?:|mailto:|tel:)/i.test(h) || h.startsWith("/") || h.startsWith("#")) return h;
  return null;
};

const safeSrc = (src: string) => {
  const s = src.trim();
  if (/^https:\/\//i.test(s) || /^data:image\/(png|jpe?g|webp|gif|avif);base64,/i.test(s)) return s;
  if (/^http:\/\//i.test(s)) return s.replace(/^http:/i, "https:");
  return null;
};

/**
 * Cleans the article body and collects its H2s for the "On this page" list.
 * `knownSlugs` lets links to old dxg.agency posts point at the post on this site.
 */
export function renderArticleHtml(raw: string, knownSlugs: ReadonlySet<string> = new Set()) {
  const toc: TocItem[] = [];
  const usedIds = new Set<string>();

  let html = raw.replace(DROP_WITH_CONTENT, "").replace(/<!--[\s\S]*?-->/g, "");

  // Rebuild every tag from the allow-list.
  html = html.replace(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g, (_m, close: string, rawTag: string, rawAttrs: string) => {
    let tag = rawTag.toLowerCase();
    if (tag === "h1") tag = "h2"; // the page title is the only H1
    if (tag === "h5" || tag === "h6") tag = "h4";
    if (!ALLOWED.has(tag)) return ""; // unwrap <span>, <div>, <font> …
    if (close) return tag === "br" || tag === "img" || tag === "hr" ? "" : `</${tag}>`;

    const a = parseAttrs(rawAttrs);
    switch (tag) {
      case "a": {
        let href = a.href ? safeHref(a.href) : null;
        if (!href) return "<a>";
        const old = href.match(OLD_POST_URL);
        if (old && knownSlugs.has(old[1].toLowerCase())) href = `/insights/${old[1].toLowerCase()}`;
        const external = /^https?:/i.test(href);
        return external
          ? `<a href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">`
          : `<a href="${escapeAttr(href)}">`;
      }
      case "img": {
        const src = a.src ? safeSrc(a.src) : null;
        if (!src) return "";
        const alt = a.alt || a.title || "";
        return `<img src="${escapeAttr(src)}" alt="${escapeAttr(alt)}" loading="lazy" decoding="async">`;
      }
      case "ol":
        return /^\d+$/.test(a.start ?? "") ? `<ol start="${a.start}">` : "<ol>";
      case "th":
      case "td": {
        const span = [a.colspan && `colspan="${parseInt(a.colspan, 10) || 1}"`, a.rowspan && `rowspan="${parseInt(a.rowspan, 10) || 1}"`]
          .filter(Boolean)
          .join(" ");
        return span ? `<${tag} ${span}>` : `<${tag}>`;
      }
      default:
        return `<${tag}>`;
    }
  });

  // Drop the editor's empty spacer paragraphs / headings and anchors that lost their href.
  html = html
    .replace(/<a>([\s\S]*?)<\/a>/g, "$1")
    .replace(/<(p|h2|h3|h4|li)>(?:\s|&nbsp;|<br>|<(?:strong|em|b|i)>|<\/(?:strong|em|b|i)>)*<\/\1>/g, "")
    .replace(/(<br>\s*){2,}/g, "<br>");

  // Anchor ids for H2/H3 + collect H2s for the table of contents.
  html = html.replace(/<(h2|h3)>([\s\S]*?)<\/\1>/g, (_m, tag: string, inner: string) => {
    const text = htmlToText(inner);
    if (!text) return "";
    let id = slugify(text);
    for (let n = 2; usedIds.has(id); n++) id = `${slugify(text)}-${n}`;
    usedIds.add(id);
    if (tag === "h2") toc.push({ id, text: text.replace(/:$/, "") });
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });

  return { html, toc };
}
