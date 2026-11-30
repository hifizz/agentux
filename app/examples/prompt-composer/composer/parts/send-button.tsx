"use client";

import { ChevronDown } from "lucide-react";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/base";
import { Button } from "@/app/examples/_shared/ui/button";
import { cx } from "@/app/examples/_shared/ui/cx";
import { Shortcut } from "@/app/examples/_shared/ui/shortcut";
import { ArrowUpIcon, SpinnerIcon, StopIcon } from "@/app/examples/_shared/ui/icons";
import { Tooltip } from "@/app/examples/_shared/ui/tooltip";

export type SendButtonProps = {
  canSend: boolean;
  onSend: () => void;
  label?: string;
  disabledLabel?: string;
  onQueue?: () => void;
  onStop?: () => void;
  stopping?: boolean;
};

function Glyph({ show, spin, children }: { show: boolean; spin?: boolean; children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className={cx(
        "absolute inset-0 grid place-items-center transition-[opacity,scale] duration-200 motion-reduce:transition-none",
        show ? "scale-100 opacity-100" : "scale-50 opacity-0",
        spin && "motion-safe:animate-spin",
      )}
    >
      {children}
    </span>
  );
}

export function SendButton({ canSend, onSend, label = "Send", disabledLabel = "Message is empty", onQueue, onStop, stopping }: SendButtonProps) {
  const state = onStop ? (stopping ? "stopping" : "stop") : canSend ? "send" : "empty";
  const tip = {
    stop: <>Stop<Shortcut keys={["⇧", "⌘", "⌫"]} /></>,
    stopping: "Stopping",
    send: <>{label}<Shortcut keys={["↵"]} /></>,
    empty: disabledLabel,
  }[state];
  const split = state === "send" && !!onQueue;
  return (
    <div className="flex items-center">
      <Tooltip label={tip}>
        <Button
          variant={state === "send" ? "primary" : state === "empty" ? "icon" : "solid"}
          aria-label={state === "stop" ? "Stop" : state === "stopping" ? "Stopping" : label}
          aria-busy={state === "stopping" || undefined}
          aria-keyshortcuts={state === "stop" ? "Shift+Meta+Backspace" : undefined}
          aria-disabled={state === "empty" || undefined}
          onClick={state === "stop" ? onStop : state === "send" ? onSend : undefined}
          className={cx(
            "size-6 rounded-ch-control px-0 [--press-squash:0.92]",
            state === "empty" && "cursor-not-allowed bg-ch-composer-send text-ch-ink-subtle opacity-50 hover:bg-ch-composer-send hover:text-ch-ink-subtle",
            state === "stopping" && "cursor-progress",
            split && "rounded-r-none",
          )}
        >
          <span aria-hidden className="relative size-5">
            <Glyph show={state === "send" || state === "empty"}>
              <ArrowUpIcon className="size-3.5" />
            </Glyph>
            <Glyph show={state === "stop"}>
              <StopIcon className="size-5" />
            </Glyph>
            <Glyph show={state === "stopping"} spin>
              <SpinnerIcon className="size-3.5" />
            </Glyph>
          </span>
        </Button>
      </Tooltip>
      {split && (
        <Menu>
          <MenuTrigger
            aria-label="More send options"
            render={<Button variant="primary" className="ch-anim-fade-in h-6 w-5 rounded-l-none rounded-r-ch-control border-l border-ch-page/20 px-0" />}
          >
            <ChevronDown aria-hidden className="size-3.5" />
          </MenuTrigger>
          <MenuContent align="end" className="w-[220px]">
            <MenuItem onClick={onSend}>
              <span className="flex-1">{label}</span>
              <Shortcut keys={["↵"]} className="ml-0" />
            </MenuItem>
            <MenuItem onClick={onQueue}>
              <span className="flex-1">Add to queue</span>
              <Shortcut keys={["⌘", "↵"]} className="ml-0" />
            </MenuItem>
          </MenuContent>
        </Menu>
      )}
    </div>
  );
}
