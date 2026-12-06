"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { InfoIcon } from "@/app/examples/_shared/ui/icons";
import { EASE_MORPH } from "@/app/examples/_shared/ui/motion";
import { cx } from "@/app/examples/_shared/ui/cx";

export type UpgradeGateProps = {
  gated: boolean;
  title: string;
  detail?: string;
  action?: string;
  onAction?: () => void;
  className?: string;
};

export function UpgradeGate({ gated, title, detail, action, onAction, className }: UpgradeGateProps) {
  const reduced = useReducedMotion();
  const move = reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_MORPH };
  return (
    <AnimatePresence initial={false}>
      {gated && (
        <motion.div
          className={cx("shrink-0 overflow-hidden", className)}
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          transition={move}
        >
          <div className="flex items-start gap-2 bg-ch-sunken px-3 py-2.5">
            <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center text-ch-ink-subtle">
              <InfoIcon className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-ch-body font-medium leading-5 text-ch-ink">{title}</p>
              {detail && <p className="mt-0.5 text-ch-caption leading-4 text-ch-ink-subtle">{detail}</p>}
            </div>
            {action && (
              <button
                type="button"
                onClick={onAction}
                className="ch-press ch-focus -mr-1 mt-0.5 shrink-0 cursor-pointer rounded-ch-control border border-ch-line bg-ch-surface px-2 py-1 text-ch-caption font-medium text-ch-ink shadow-ch-chip hover:bg-ch-secondary-hover active:bg-ch-secondary-press"
              >
                {action}
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
