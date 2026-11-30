"use client";

import { useRef, useState } from "react";
import { findModel } from "@/app/examples/_shared/models";
import { cx } from "@/app/examples/_shared/ui/cx";
import { activeStrip } from "./tables";
import type { Attachment, AttachControl, BusyPolicy, ContextControl, ModelControl, PermissionControl, Strip, Submission, TrayControl } from "./types";
import { AttachButton } from "./parts/attach-button";
import { AttachmentChips } from "./parts/attachment-chips";
import { BottomTray } from "./parts/bottom-tray";
import { ContextUsage } from "./parts/context-usage";
import { DirectoryPicker } from "./parts/directory-picker";
import { HostPicker } from "./parts/host-picker";
import { PromptInput } from "./parts/prompt-input";
import { RepoBranchPicker } from "./parts/repo-picker";
import { EffortPicker } from "./parts/effort-picker";
import { ModelPicker } from "./parts/model-picker";
import { PermissionPicker } from "./parts/permission-picker";
import { SendButton } from "./parts/send-button";
import { TopTray } from "./parts/strips/top-tray";

export type PromptComposerProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder: string;
  onSubmit: (submission: Submission) => void | Promise<void>;

  busy?: boolean;
  busyPolicy?: BusyPolicy;
  onStop?: () => void | Promise<void>;

  attach?: AttachControl;
  model?: ModelControl;
  permission?: PermissionControl;
  context?: ContextControl;

  strips?: readonly Strip[];
  tray?: TrayControl;

  density?: "regular" | "compact";
  disabled?: boolean;
  autoFocus?: boolean;
  textareaRef?: React.Ref<HTMLTextAreaElement>;
  className?: string;
};

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as React.RefObject<T | null>).current = value;
}

export function PromptComposer({
  value,
  defaultValue = "",
  onValueChange,
  placeholder,
  onSubmit,
  busy = false,
  busyPolicy = "block",
  onStop,
  attach,
  model,
  permission,
  context,
  strips = [],
  tray,
  density = "regular",
  disabled = false,
  autoFocus,
  textareaRef,
  className,
}: PromptComposerProps) {
  const [inner, setInner] = useState(defaultValue);
  const text = value ?? inner;
  const setText = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const [attachments, setAttachments] = useState<readonly Attachment[]>([]);
  const [stopping, setStopping] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [usageDismissed, setUsageDismissed] = useState(false);
  const own = useRef<HTMLTextAreaElement | null>(null);

  const hasContent = text.trim().length > 0 || attachments.length > 0;
  const canSend = hasContent && !sending && !disabled && !(busy && busyPolicy === "block");
  const steerable = busy && busyPolicy === "steerable";
  const canStop = busy && !!onStop && !disabled && (!hasContent || busyPolicy === "block");
  const sendLabel = steerable ? "Steer" : busy && busyPolicy === "queue" ? "Add to queue" : "Send";
  const disabledLabel = !hasContent ? "Message is empty" : disabled ? "Unavailable" : sending ? "Sending" : "Wait for the run to finish";

  const send = async (queue = false) => {
    if (!canSend) return;
    const whenBusy = !busy ? null : steerable && !queue ? "steer" : "queue";
    setSending(true);
    setError(undefined);
    try {
      await onSubmit({ text: text.trim(), attachments, model: model?.value, permission: permission?.value, whenBusy });
      setText("");
      setAttachments([]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSending(false);
      own.current?.focus();
    }
  };

  const stop = async () => {
    if (!onStop || stopping) return;
    setStopping(true);
    setError(undefined);
    try {
      await onStop();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setStopping(false);
    }
  };

  const strip = activeStrip(strips);
  const stripCollapsed = strip?.kind === "usage" && usageDismissed;
  const card = model ? findModel(model.catalog, model.value.key) : undefined;

  return (
    <div
      className={cx("@container relative z-30 flex flex-col", className)}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && e.shiftKey && (e.metaKey || e.ctrlKey) && canStop) {
          e.preventDefault();
          void stop();
        }
      }}
    >
      <TopTray strip={strip} collapsed={stripCollapsed} onDismissUsage={() => setUsageDismissed(true)} />
      {error && (
        <p role="alert" className="pb-2 text-ch-caption text-ch-diff-del-ink">
          {error}
        </p>
      )}
      <div className={cx(strip && "-mt-4", "flex flex-col")}>
        <PromptInput
          value={text}
          onChange={setText}
          placeholder={placeholder}
          onEnter={(e) => void send(e.metaKey || e.ctrlKey)}
          inputRef={(el) => {
            own.current = el;
            assignRef(textareaRef, el);
          }}
          autoFocus={autoFocus}
          disabled={disabled}
          invalid={!!error}
          density={density}
          header={<AttachmentChips attachments={attachments} onRemove={(id) => setAttachments((a) => a.filter((x) => x.id !== id))} />}
          start={
            <>
              {attach && <AttachButton {...attach} onAttach={(files) => setAttachments((a) => [...a, ...files])} />}
              {permission && <PermissionPicker {...permission} disabled={disabled} />}
            </>
          }
          end={
            <>
              {context && <ContextUsage {...context} disabled={disabled} />}
              {model && <ModelPicker {...model} disabled={disabled} />}
              {model && card && <EffortPicker model={card} value={model.value.effort} disabled={disabled} onChange={(effort) => model.onChange({ ...model.value, effort })} />}
              <SendButton
                canSend={canSend}
                onSend={() => void send()}
                onQueue={steerable ? () => void send(true) : undefined}
                label={sendLabel}
                disabledLabel={disabledLabel}
                onStop={canStop ? () => void stop() : undefined}
                stopping={stopping}
              />
            </>
          }
        />
        {tray && (
          <BottomTray
            start={
              <>
                {tray.directory && <DirectoryPicker {...tray.directory} disabled={disabled} />}
                {tray.repo && <RepoBranchPicker {...tray.repo} disabled={disabled} />}
              </>
            }
            end={tray.host && <HostPicker {...tray.host} disabled={disabled} />}
          />
        )}
      </div>
    </div>
  );
}
