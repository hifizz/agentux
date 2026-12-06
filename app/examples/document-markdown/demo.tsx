"use client";

import { useState, useSyncExternalStore } from "react";
import { BookOpen, ChevronUp, Type } from "lucide-react";
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/components/ui/base/menu";
import { articles } from "./articles";
import { DocumentMarkdown } from "./document-markdown";
import { ModelOverview } from "./model-overview/view";
import type { OverviewArticle } from "./model-overview/types";

const trigger = "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white px-4 text-sm font-medium text-black/80 shadow-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/10 dark:bg-[#252525] dark:text-white/90 dark:hover:bg-[#303030]";
const typefaces = { original: "原版排版", han: "中文正文 · 思源黑体", serif: "仅正文 · OpenSI Serif", mono: "仅代码 · OpenSI Mono", both: "正文与代码 · Serif + Mono" };

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

function currentId() {
  return window.location.hash.slice(1).split("-section-")[0];
}

export default function Demo({ documents = articles, fontClassName }: { documents?: OverviewArticle[]; fontClassName?: string }) {
  const [typeface, setTypeface] = useState("original");
  const id = useSyncExternalStore(subscribe, currentId, () => "");
  const article = documents.find((entry) => entry.id === id) ?? documents[0];

  return (
    <div className="relative h-full" lang="zh-CN">
      <div key={article.id} className={`dm-stage ${fontClassName ?? ""}`} data-typeface={fontClassName ? typeface : "original"} style={{ paddingBlockEnd: fontClassName ? 128 : 80 }}>
        {article.overview
          ? <ModelOverview id={article.id} body={article.body} data={article.overview} />
          : <DocumentMarkdown id={article.id} eyebrow="开发指南　›　对话管理">{article.body}</DocumentMarkdown>}
      </div>
      <div className="absolute right-4 bottom-4 flex flex-col items-end gap-2">
        {fontClassName && (
          <Menu>
            <MenuTrigger className={trigger}><Type size={16} aria-hidden />字体<ChevronUp size={14} aria-hidden /></MenuTrigger>
            <MenuContent side="top" align="end" aria-label="选择字体" lang="zh-CN">
              <MenuRadioGroup value={typeface} onValueChange={setTypeface}>
                {Object.entries(typefaces).map(([value, label]) => (
                  <MenuRadioItem key={value} value={value} closeOnClick>{label}</MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuContent>
          </Menu>
        )}
        <Menu>
          <MenuTrigger className={trigger}><BookOpen size={16} aria-hidden />切换文档<ChevronUp size={14} aria-hidden /></MenuTrigger>
          <MenuContent side="top" align="end" aria-label="选择文档" lang="zh-CN">
            <MenuRadioGroup value={article.id} onValueChange={(id: string) => { window.location.hash = id; }}>
              {documents.map(({ id, title }) => (
                <MenuRadioItem key={id} value={id} closeOnClick>{title}</MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </div>
    </div>
  );
}
