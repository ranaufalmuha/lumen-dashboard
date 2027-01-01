"use client";

import * as React from "react";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sanitizeHtml } from "@/lib/sanitize";
import { cn } from "@/lib/utils";

type Panel = "link" | "image" | null;

export type RichTextEditorProps = {
  /** Initial article HTML. The editor is uncontrolled after mount — read changes via onChange. */
  initialHtml: string;
  onChange: (html: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
};

const TOOLBAR_BUTTON =
  "grid size-8 shrink-0 place-items-center rounded-lg text-muted transition-colors outline-none hover:bg-surface hover:text-fg focus-visible:ring-2 focus-visible:ring-accent [&_svg]:size-4";

const SAFE_LINK = /^(https?:\/\/|mailto:|\/(?!\/)|#)/;
const SAFE_IMAGE = /^(https?:\/\/|\/(?!\/)|data:image\/)/;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Notion-style WYSIWYG editor: type directly in the styled article.
 * Uses contenteditable + execCommand for in-place formatting, plain-text paste,
 * and an allowlist sanitizer on load. Stored value is article HTML.
 */
export function RichTextEditor({
  initialHtml,
  onChange,
  placeholder = "Start writing…",
  ariaLabel = "Article body",
  className,
}: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null);
  const savedRange = React.useRef<Range | null>(null);
  const [initial] = React.useState(() => sanitizeHtml(initialHtml));
  const [isEmpty, setIsEmpty] = React.useState(
    () => initial.replace(/<[^>]*>/g, "").trim() === "" && !/<(img|hr|figure)/i.test(initial),
  );

  const [panel, setPanel] = React.useState<Panel>(null);
  const [panelError, setPanelError] = React.useState<string | null>(null);
  const [linkText, setLinkText] = React.useState("");
  const [linkUrl, setLinkUrl] = React.useState("");
  const [imageUrl, setImageUrl] = React.useState("");
  const [imageAlt, setImageAlt] = React.useState("");

  const emit = () => {
    const element = editorRef.current;
    if (element) onChange(element.innerHTML);
  };

  const syncEmpty = () => {
    const element = editorRef.current;
    if (!element) return;
    setIsEmpty(
      (element.textContent ?? "").trim() === "" &&
        !element.querySelector("img, hr, figure"),
    );
  };

  const run = (command: string, value?: string) => {
    const element = editorRef.current;
    if (!element) return;
    element.focus();
    document.execCommand(command, false, value);
    emit();
    syncEmpty();
  };

  const toggleBlock = (tag: "h2" | "h3" | "blockquote" | "pre") => {
    const element = editorRef.current;
    if (!element) return;
    element.focus();
    const current = (
      document.queryCommandValue("formatBlock") || ""
    ).toLowerCase();
    document.execCommand("formatBlock", false, current === tag ? "p" : tag);
    emit();
    syncEmpty();
  };

  const saveSelection = () => {
    const selection = window.getSelection();
    const element = editorRef.current;
    if (
      element &&
      selection &&
      selection.rangeCount > 0 &&
      element.contains(selection.anchorNode)
    ) {
      savedRange.current = selection.getRangeAt(0).cloneRange();
    } else {
      savedRange.current = null;
    }
  };

  const restoreSelection = () => {
    const element = editorRef.current;
    if (!element) return;
    element.focus();
    const selection = window.getSelection();
    if (!selection) return;
    selection.removeAllRanges();
    if (
      savedRange.current &&
      element.contains(savedRange.current.commonAncestorContainer)
    ) {
      selection.addRange(savedRange.current);
    } else {
      const range = document.createRange();
      range.selectNodeContents(element);
      range.collapse(false);
      selection.addRange(range);
    }
  };

  const openPanel = (next: Exclude<Panel, null>) => {
    saveSelection();
    setPanel((current) => (current === next ? null : next));
    setPanelError(null);
  };

  const closePanel = () => {
    setPanel(null);
    setPanelError(null);
    editorRef.current?.focus();
  };

  const applyLink = () => {
    const url = linkUrl.trim();
    if (!SAFE_LINK.test(url)) {
      setPanelError(
        "Enter a full https:// URL, a mailto: address, or a path starting with /.",
      );
      return;
    }
    const text = linkText.trim();

    if (!text) {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) {
        setPanelError("Select some text first, or type the link text.");
        return;
      }
    }

    restoreSelection();
    if (text) {
      document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer noopener">${escapeHtml(text)}</a>&nbsp;`,
      );
    } else {
      document.execCommand("createLink", false, url);
      editorRef.current?.querySelectorAll("a").forEach((anchor) => {
        anchor.setAttribute("target", "_blank");
        anchor.setAttribute("rel", "noreferrer noopener");
      });
    }
    emit();
    setPanel(null);
    setLinkText("");
    setLinkUrl("");
    setPanelError(null);
    editorRef.current?.focus();
  };

  const applyImage = () => {
    const url = imageUrl.trim();
    if (!SAFE_IMAGE.test(url)) {
      setPanelError(
        "Use an https:// URL, a path from /public (like /images/photo.jpg) or an image data URL.",
      );
      return;
    }
    const alt = imageAlt.trim();
    restoreSelection();
    document.execCommand(
      "insertHTML",
      false,
      `<figure><img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" loading="lazy">${
        alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : ""
      }</figure><p><br></p>`,
    );
    emit();
    syncEmpty();
    setPanel(null);
    setImageUrl("");
    setImageAlt("");
    setPanelError(null);
    editorRef.current?.focus();
  };

  const onEditorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openPanel("link");
    }
  };

  const onPaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    const text = event.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
    emit();
    syncEmpty();
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[10px] border border-line bg-surface focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25",
        className,
      )}
    >
      <div
        role="toolbar"
        aria-label="Formatting"
        onMouseDown={(event) => event.preventDefault()}
        className="flex flex-wrap items-center gap-0.5 border-b border-line bg-surface-2/70 px-1.5 py-1.5"
      >
        <button
          type="button"
          title="Heading 2"
          aria-label="Heading 2"
          className={TOOLBAR_BUTTON}
          onClick={() => toggleBlock("h2")}
        >
          <Heading2 aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Heading 3"
          aria-label="Heading 3"
          className={TOOLBAR_BUTTON}
          onClick={() => toggleBlock("h3")}
        >
          <Heading3 aria-hidden="true" />
        </button>
        <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
        <button
          type="button"
          title="Bold (⌘B)"
          aria-label="Bold"
          className={TOOLBAR_BUTTON}
          onClick={() => run("bold")}
        >
          <Bold aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Italic (⌘I)"
          aria-label="Italic"
          className={TOOLBAR_BUTTON}
          onClick={() => run("italic")}
        >
          <Italic aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Link (⌘K)"
          aria-label="Insert link"
          aria-pressed={panel === "link"}
          className={TOOLBAR_BUTTON}
          onClick={() => openPanel("link")}
        >
          <Link2 aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Insert image"
          aria-label="Insert image"
          aria-pressed={panel === "image"}
          className={TOOLBAR_BUTTON}
          onClick={() => openPanel("image")}
        >
          <ImageIcon aria-hidden="true" />
        </button>
        <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
        <button
          type="button"
          title="Bulleted list"
          aria-label="Bulleted list"
          className={TOOLBAR_BUTTON}
          onClick={() => run("insertUnorderedList")}
        >
          <List aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Numbered list"
          aria-label="Numbered list"
          className={TOOLBAR_BUTTON}
          onClick={() => run("insertOrderedList")}
        >
          <ListOrdered aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Quote"
          aria-label="Quote"
          className={TOOLBAR_BUTTON}
          onClick={() => toggleBlock("blockquote")}
        >
          <Quote aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Code block"
          aria-label="Code block"
          className={TOOLBAR_BUTTON}
          onClick={() => toggleBlock("pre")}
        >
          <Code aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Divider"
          aria-label="Insert divider"
          className={TOOLBAR_BUTTON}
          onClick={() => run("insertHorizontalRule")}
        >
          <Minus aria-hidden="true" />
        </button>
      </div>

      {panel === "link" ? (
        <div className="animate-fade-in border-b border-line bg-surface-2/50 p-3">
          <div className="grid gap-2 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
            <Input
              value={linkText}
              onChange={(event) => setLinkText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyLink();
                }
              }}
              placeholder="Link text (or select text)"
              aria-label="Link text"
              className="h-8 text-xs"
            />
            <Input
              value={linkUrl}
              onChange={(event) => setLinkUrl(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyLink();
                }
              }}
              placeholder="https://example.com"
              aria-label="Link URL"
              className="h-8 text-xs"
            />
            <div className="flex gap-1.5">
              <Button size="sm" onClick={applyLink}>
                Add link
              </Button>
              <Button size="sm" variant="secondary" onClick={closePanel}>
                Cancel
              </Button>
            </div>
          </div>
          {panelError ? (
            <p role="alert" className="mt-2 text-xs text-danger">
              {panelError}
            </p>
          ) : null}
        </div>
      ) : null}

      {panel === "image" ? (
        <div className="animate-fade-in border-b border-line bg-surface-2/50 p-3">
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_auto]">
            <Input
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyImage();
                }
              }}
              placeholder="Image URL or /images/photo.jpg"
              aria-label="Image URL"
              className="h-8 text-xs"
            />
            <Input
              value={imageAlt}
              onChange={(event) => setImageAlt(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyImage();
                }
              }}
              placeholder="Alt text (describe the image)"
              aria-label="Image alt text"
              className="h-8 text-xs"
            />
            <div className="flex gap-1.5">
              <Button size="sm" onClick={applyImage}>
                Insert
              </Button>
              <Button size="sm" variant="secondary" onClick={closePanel}>
                Cancel
              </Button>
            </div>
          </div>
          {panelError ? (
            <p role="alert" className="mt-2 text-xs text-danger">
              {panelError}
            </p>
          ) : (
            <p className="mt-2 text-xs text-muted">
              Tip: images in /public are referenced as /images/name.jpg. Add alt
              text for accessibility.
            </p>
          )}
        </div>
      ) : null}

      <div className="relative">
        {isEmpty ? (
          <p
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-6 max-w-[calc(100%-3rem)] text-base text-faint"
          >
            {placeholder}
          </p>
        ) : null}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label={ariaLabel}
          spellCheck
          onInput={() => {
            emit();
            syncEmpty();
          }}
          onKeyDown={onEditorKeyDown}
          onPaste={onPaste}
          className="prose-article min-h-[480px] px-6 py-5 text-base outline-none"
          dangerouslySetInnerHTML={{ __html: initial }}
        />
      </div>
    </div>
  );
}
