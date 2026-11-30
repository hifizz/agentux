"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cx } from "@/app/examples/_shared/ui/cx";
import { EASE_OUT_STRONG } from "@/app/examples/_shared/ui/motion";
import "./message.css";

export type ShadowExpandProps = {
  children: React.ReactNode;
  collapsedHeight?: number;
  fade?: number;
  className?: string;
  contentClassName?: string;
};

export function ShadowExpand({ children, collapsedHeight = 160, fade = 64, className, contentClassName }: ShadowExpandProps) {
  const reduced = useReducedMotion();
  const id = useId();
  const content = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [expandable, setExpandable] = useState(false);
  const clipped = expandable && !open;
  const move = reduced || !touched ? { duration: 0 } : { duration: 0.32, ease: EASE_OUT_STRONG };

  useLayoutEffect(() => {
    const el = content.current;
    if (!el) return;
    const measure = () => setExpandable(el.getBoundingClientRect().height > collapsedHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [collapsedHeight]);

  return (
    <div className={cx("relative", className)}>
      <motion.div
        id={id}
        initial={false}
        animate={{ height: clipped ? collapsedHeight : "auto", "--tf-expand-fade": clipped ? `${fade}px` : "0px" }}
        transition={move}
        className={cx("overflow-hidden", expandable && "tf-expand-mask")}
      >
        <div ref={content} className={contentClassName}>
          {children}
        </div>
        {expandable && <div aria-hidden className="h-9 shrink-0" />}
      </motion.div>
      {expandable && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={open ? "Collapse content" : "Expand content"}
          onClick={() => {
            setTouched(true);
            setOpen((value) => !value);
          }}
          className="ch-focus ch-press absolute bottom-0 left-1/2 flex h-9 w-12 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full text-ch-ink-muted hover:bg-ch-ghost-hover hover:text-ch-ink"
        >
          <ChevronDown aria-hidden className={cx("size-4", open && "rotate-180", !reduced && "transition-transform duration-200")} />
        </button>
      )}
    </div>
  );
}
