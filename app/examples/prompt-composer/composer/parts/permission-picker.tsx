"use client";

import { ChevronDown, FilePenLine, ShieldCheck, ShieldOff, ShieldQuestion, type LucideIcon } from "lucide-react";
import { CHIP, Menu, MenuContent, MenuGroup, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/components/ui/base";
import { cx } from "@/app/examples/_shared/ui/cx";
import { ALL_PERMISSION_MODES, PERMISSION_MODES } from "../tables";
import type { PermissionControl, PermissionMode } from "../types";

const PERMISSION_ICONS: Record<PermissionMode, LucideIcon> = {
  ask: ShieldQuestion,
  edit: FilePenLine,
  auto: ShieldCheck,
  bypass: ShieldOff,
};

export type PermissionPickerProps = PermissionControl & { disabled?: boolean };

export function PermissionPicker({ value, onChange, modes = ALL_PERMISSION_MODES, disabled }: PermissionPickerProps) {
  const current = PERMISSION_MODES[value];
  const CurrentIcon = PERMISSION_ICONS[value];
  return (
    <Menu>
      <MenuTrigger disabled={disabled} aria-label={`Permissions: ${current.label}`} className={cx(CHIP, "gap-1.5", current.risky && "text-ch-diff-del-ink hover:text-ch-diff-del-ink data-popup-open:text-ch-diff-del-ink")}>
        <CurrentIcon aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" />
        <span className="hidden @min-[400px]:inline">{current.label}</span>
        <ChevronDown aria-hidden className="hidden size-3.5 shrink-0 @min-[400px]:block" />
      </MenuTrigger>
      <MenuContent className="w-[272px]">
        <MenuGroup>
          <MenuLabel>Permissions</MenuLabel>
          <MenuRadioGroup value={value} onValueChange={(next: PermissionMode) => onChange(next)}>
            {modes.map((m) => {
              const info = PERMISSION_MODES[m];
              const Icon = PERMISSION_ICONS[m];
              return (
                <MenuRadioItem key={m} value={m} closeOnClick>
                  <div className="flex items-start gap-2">
                    <Icon aria-hidden strokeWidth={1.25} className={cx("mt-1 size-4 shrink-0", info.risky && "text-ch-diff-del-ink")} />
                    <span className="flex min-w-0 flex-col">
                      <span className={info.risky ? "text-ch-diff-del-ink" : "text-ch-ink"}>{info.label}</span>
                      <span className="text-ch-caption text-ch-ink-muted">{info.hint}</span>
                    </span>
                  </div>
                </MenuRadioItem>
              );
            })}
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
}
