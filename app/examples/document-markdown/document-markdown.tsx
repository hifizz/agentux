"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Markdown } from "@pierre/words/react";
import { createHighlightsPlugin } from "@pierre/words/highlights";
import light from "@pierre/highlights/themes/github-light-default";
import dark from "@pierre/highlights/themes/github-dark-default";
import "./document-markdown.css";

const plugins = { code: createHighlightsPlugin({ themes: { light, dark }, defaultColor: "light-dark()" }) };
const controls = { code: { copy: true, download: false } };
const components = {
  table: (html: string) => `<div class="dm-table">${html}</div>`,
  blockquote: (html: string) => {
    const marker = '<blockquote data-markdown="blockquote">\n<p data-markdown="p">[!NOTE]';
    return html.startsWith(marker)
      ? html.replace(marker, '<aside role="note"><p>').replace(/<\/blockquote>$/, "</aside>")
      : html;
  },
};

export function DocumentMarkdown({ children, id, eyebrow, streaming = false }: { children: string; id?: string; eyebrow?: string; streaming?: boolean }) {
  const instance = useId();
  const prefix = id ?? instance;
  const article = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    if (streaming) return;
    const links = Array.from(article.current?.querySelectorAll("h2, h3, h4") ?? [], (heading, index) => {
      heading.id = `${prefix}-section-${index + 1}`;
      const link = document.createElement("a");
      link.className = "dm-permalink";
      link.href = `#${heading.id}`;
      link.setAttribute("aria-label", `Copy section link: ${heading.textContent}`);
      heading.append(link);
      if (link.hash === location.hash) heading.scrollIntoView({ block: "start" });
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, [children, prefix, streaming]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <article id={id} ref={article} className="dm-paper" onClick={(event) => {
      const link = event.target instanceof Element && event.target.closest("a.dm-permalink");
      if (link instanceof HTMLAnchorElement && !event.metaKey && !event.ctrlKey && navigator.clipboard) {
        event.preventDefault();
        void navigator.clipboard.writeText(link.href).then(() => setCopied(link.hash)).catch(() => { location.hash = link.hash; });
      }
    }}>
      {eyebrow && <div className="dm-eyebrow">{eyebrow}</div>}
      <Markdown className="dm-prose" mode={streaming ? "streaming" : "static"} isAnimating={streaming} components={components} plugins={plugins} controls={controls} lineNumbers={false} cjk>
        {children}
      </Markdown>
      <span role="status" className="dm-status">{copied ? "Section link copied" : ""}</span>
    </article>
  );
}
