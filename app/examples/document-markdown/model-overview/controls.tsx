"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, Info } from "lucide-react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/base/menu";
import { Tooltip } from "@/components/ui/base/tooltip";

function useCopy(value: string) {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback("已复制");
    } catch {
      setFeedback("未能复制，请手动复制");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(""), 1800);
  }
  return { feedback, copy };
}

export function CopyId({ value, hero = false }: { value: string; hero?: boolean }) {
  const { feedback, copy } = useCopy(value);
  const Mark = feedback === "已复制" ? Check : Copy;
  return <>
    <Tooltip label={feedback || "复制"}>
      <button type="button" className={hero ? "ov-control ov-hero-id" : "ov-id"} aria-label={`复制模型 ID ${value}`} onClick={copy}>
        <code>{value}</code>{hero && <Mark size={14} aria-hidden />}
      </button>
    </Tooltip>
    <span className="sr-only" role="status">{feedback}</span>
  </>;
}

export function PageActions({ body, source, chat }: { body: string; source: string; chat: string }) {
  const { feedback, copy } = useCopy(body);
  return <div className="ov-page-actions">
    <button type="button" className="ov-control" onClick={copy}><Copy size={14} aria-hidden />{feedback || "Copy page"}</button>
    <Menu>
      <MenuTrigger className="ov-control" aria-label="更多选项"><ChevronDown size={14} /></MenuTrigger>
      <MenuContent side="bottom" align="end">
        <MenuItem onClick={copy}>Copy page as Markdown</MenuItem>
        <MenuItem render={<a href={`${source}.md`} target="_blank" rel="noreferrer" />}>Open Markdown</MenuItem>
        <MenuItem render={<a href={chat} target="_blank" rel="noreferrer" />}>Chat in Claude.ai</MenuItem>
      </MenuContent>
    </Menu>
    <span className="sr-only" role="status">{feedback}</span>
  </div>;
}

export function ColumnInfo({ label, text }: { label: string; text: string }) {
  return <BasePopover.Root>
    <BasePopover.Trigger className="ov-info" aria-label={`关于 ${label}`}><Info size={15} aria-hidden /></BasePopover.Trigger>
    <BasePopover.Portal>
      <BasePopover.Positioner side="top" sideOffset={6} className="z-[110]">
        <BasePopover.Popup className="ov-popup" aria-label={label} lang="zh-CN">{text}</BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  </BasePopover.Root>;
}
