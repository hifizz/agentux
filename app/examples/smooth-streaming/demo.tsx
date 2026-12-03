"use client";

import { memo, useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@/components/ui/base/menu";
import { ShadowScroll } from "../_message/shadow-scroll";
import { useSmoothStream } from "../_message/use-smooth-stream";
import { articles } from "../document-markdown/articles";
import { DocumentMarkdown } from "../document-markdown/document-markdown";
import { FpsMeter } from "./fps-meter";
import { useDeltaStream } from "./use-delta-stream";

const shortSample = {
  id: "short",
  title: "短示例",
  body: `Tokens rarely arrive at an even pace. The network hands over a burst of forty characters, then nothing for half a second, then three more.

**Smoothing** keeps a small buffer and drains it on every animation frame:

1. When the buffer is small it writes at a steady floor rate.
2. When a burst lands it speeds up so the backlog clears in about half a second.
3. When the stream ends it keeps going until the text has caught up.

Both columns receive the same text. Watch how their character counts converge after the last chunk.`,
};

const Column = memo(function Column({ label, text, total, follow }: { label: string; text: string; total: number; follow: boolean }) {
  return (
    <section className="flex min-h-0 min-w-0 flex-col gap-2">
      <h3 className="flex items-baseline justify-between gap-2 border-b border-ch-line pb-2 text-ch-caption text-ch-ink-subtle">
        {label}<span className="tabular-nums">{text.length} / {total}</span>
      </h3>
      <ShadowScroll follow={follow} fade={12} className="flex-1" contentClassName="py-3 pe-2" jumpLabel="回到最新输出">
        <DocumentMarkdown streaming={text.length < total}>{text}</DocumentMarkdown>
      </ShadowScroll>
    </section>
  );
});

function Compare({ source, fast, follow }: { source: string; fast: boolean; follow: boolean }) {
  const raw = useDeltaStream(source, fast);
  const smooth = useSmoothStream(raw);
  return (
    <div className="grid min-h-0 flex-1 grid-rows-2 gap-5 md:grid-cols-2 md:grid-rows-1 md:gap-8">
      <Column label="原始 Delta" text={raw} total={source.length} follow={follow} />
      <Column label="平滑输出" text={smooth.text} total={source.length} follow={follow} />
    </div>
  );
}

export default function Demo({ documents = articles }: { documents?: typeof articles }) {
  const [id, setId] = useState(documents[0].id);
  const [fast, setFast] = useState(false);
  const [follow, setFollow] = useState(true);
  const [run, setRun] = useState(0);
  const samples = [...documents, shortSample];
  const selected = samples.find((sample) => sample.id === id) ?? samples[0];
  return (
    <div className="tf-chat flex h-full min-w-0 flex-col gap-3 px-3 pt-14 pb-3 text-ch-ink sm:px-5" lang="zh-CN">
      <FpsMeter key={`fps:${selected.id}:${run}:${fast}`} />
      <Compare key={`${selected.id}:${run}`} source={selected.body} fast={fast} follow={follow} />
      <div className="flex shrink-0 items-center justify-end gap-3">
        <span className="truncate text-ch-caption text-ch-ink-subtle">{selected.title} · {fast ? "快速输出" : "随机 Delta"}</span>
        <Menu>
          <MenuTrigger className="ch-focus inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-ch-line bg-ch-surface px-4 text-sm shadow-sm">
            <SlidersHorizontal size={16} aria-hidden />输出控制
          </MenuTrigger>
          <MenuContent side="top" align="end" aria-label="输出控制" lang="zh-CN">
            <MenuGroup>
              <MenuLabel>演示文档</MenuLabel>
              <MenuRadioGroup value={id} onValueChange={setId}>
                {samples.map(({ id, title }) => <MenuRadioItem key={id} value={id} closeOnClick>{title}</MenuRadioItem>)}
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>传输节奏</MenuLabel>
              <MenuRadioGroup value={fast ? "fast" : "random"} onValueChange={(mode) => setFast(mode === "fast")}>
                <MenuRadioItem value="random" closeOnClick>随机 Delta</MenuRadioItem>
                <MenuRadioItem value="fast" closeOnClick>快速输出（固定 Delta）</MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>阅读位置</MenuLabel>
              <MenuRadioGroup value={follow ? "follow" : "hold"} onValueChange={(mode) => setFollow(mode === "follow")}>
                <MenuRadioItem value="follow" closeOnClick>跟随最新输出</MenuRadioItem>
                <MenuRadioItem value="hold" closeOnClick>保持阅读位置</MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem onClick={() => setRun((r) => r + 1)}><RotateCcw size={14} aria-hidden />从头重播</MenuItem>
          </MenuContent>
        </Menu>
      </div>
    </div>
  );
}
