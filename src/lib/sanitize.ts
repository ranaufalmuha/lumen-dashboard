/**
 * Allowlist HTML sanitizer for rich-text article bodies.
 * Runs in the browser with DOMParser (returns input unchanged during SSR, where
 * only trusted seed HTML is rendered). Keeps a small set of formatting tags and
 * safe attributes; removes scripts, event handlers, styles and unsafe URLs.
 */

const ALLOWED_TAGS = new Set([
  "h1", "h2", "h3", "h4", "p", "br", "hr", "div", "span",
  "strong", "b", "em", "i", "u", "s",
  "ul", "ol", "li", "blockquote", "pre", "code",
  "a", "img", "figure", "figcaption",
]);

const DROP_WITH_CONTENT = new Set([
  "script", "style", "iframe", "object", "embed", "template", "noscript",
  "svg", "math", "link", "meta", "form", "input", "button", "textarea", "select",
]);

const SAFE_HREF = /^(https?:|mailto:|\/(?!\/)|#)/;
const SAFE_SRC = /^(https?:|\/(?!\/)|data:image\/)/;

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "target", "rel"]),
  img: new Set(["src", "alt", "loading"]),
};

function clean(node: Node) {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) continue;

    if (child.nodeType !== Node.ELEMENT_NODE) {
      child.remove();
      continue;
    }

    const element = child as HTMLElement;
    const tag = element.tagName.toLowerCase();

    if (DROP_WITH_CONTENT.has(tag)) {
      element.remove();
      continue;
    }

    clean(element);

    if (!ALLOWED_TAGS.has(tag)) {
      element.replaceWith(...Array.from(element.childNodes));
      continue;
    }

    const allowed = ALLOWED_ATTRS[tag] ?? new Set<string>();
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.name.toLowerCase();
      if (!allowed.has(name)) element.removeAttribute(attribute.name);
    }

    if (tag === "a") {
      const href = element.getAttribute("href") ?? "";
      if (!SAFE_HREF.test(href)) element.removeAttribute("href");
      element.setAttribute("target", "_blank");
      element.setAttribute("rel", "noreferrer noopener");
    }

    if (tag === "img") {
      const src = element.getAttribute("src") ?? "";
      if (!SAFE_SRC.test(src)) {
        element.remove();
        continue;
      }
      element.setAttribute("loading", "lazy");
    }
  }
}

export function sanitizeHtml(html: string): string {
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return html;
  }
  const doc = new DOMParser().parseFromString(`<!doctype html><body>${html}</body>`, "text/html");
  clean(doc.body);
  return doc.body.innerHTML;
}
