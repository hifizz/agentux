"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { AiStatus } from "./ai-status";
import {
  PromptComposer,
  type PermissionMode,
  type QueuedMessage,
  type Strip,
  type Submission,
} from "./composer";
import { CONTEXT, useDirectory, useHost, useRepo } from "./fixtures";
import {
  DEFAULT_DEMO_SELECTION,
  DEMO_MODELS,
  type ModelSelection,
} from "@/app/examples/_shared/models";

const STEP_MS = 2200;
const WORD_MS = 110;
const STEPS = ["thinking", "researching", "analyzing"] as const;

const ANSWERS = [
  "Read the composer as a stack of parts. The card owns the textarea and the Enter rule, the pickers own their menus, and the root only keeps state and builds one submission.",
  "Send something while I am still writing and it joins the current run as a steer. Press Command Enter to park it in the queue strip above the card instead.",
  "Every control is one object. Pass model, permission, attach, strips or tray and it appears. Leave it out and the composer stays quiet.",
];

const CHANGED = [
  { path: "app/examples/prompt-composer/demo.tsx", add: 42, del: 8 },
  { path: "lib/components.ts", add: 12, del: 2 },
];

type Phase = (typeof STEPS)[number] | "writing" | "done" | "stopped";

type Message = {
  id: number;
  prompt: string;
  meta: string;
  answer: string;
  shown: number;
  phase: Phase;
};

const SPRING = { type: "spring", duration: 0.5, bounce: 0.15 } as const;

function describe(submission: Submission) {
  const model =
    DEMO_MODELS.find((m) => m.key === submission.model?.key)?.name ?? "Model";
  const files = submission.attachments.length
    ? ` · ${submission.attachments.length} file${submission.attachments.length > 1 ? "s" : ""}`
    : "";
  return `${model} · ${submission.permission ?? "ask"}${files}`;
}

export default function Demo() {
  const reduced = !!useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([]);
  const [queue, setQueue] = useState<QueuedMessage[]>([]);
  const [model, setModel] = useState<ModelSelection>(DEFAULT_DEMO_SELECTION);
  const [permission, setPermission] = useState<PermissionMode>("edit");
  const [changes, setChanges] = useState(false);
  const turn = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const live = messages.at(-1);
  const busy = !!live && live.phase !== "done" && live.phase !== "stopped";
  const directory = useDirectory();
  const repo = useRepo();
  const host = useHost(busy ? "running" : "ready");
  const spent = messages.reduce((n, m) => n + 600 + m.shown * 2, 0);
  const context = {
    ...CONTEXT,
    segments: CONTEXT.segments.map((s) =>
      s.id === "messages" ? { ...s, tokens: s.tokens + spent } : s,
    ),
  };

  const start = (prompt: string, meta: string) => {
    const id = ++turn.current;
    setMessages((list) => [
      ...list,
      {
        id,
        prompt,
        meta,
        answer: ANSWERS[(id - 1) % ANSWERS.length],
        shown: 0,
        phase: "thinking",
      },
    ]);
  };

  const drain = () => {
    const [next, ...rest] = queue;
    if (!next) return;
    setQueue(rest);
    start(
      next.text,
      next.mode === "steer" ? "steered into the run" : "from the queue",
    );
  };

  useEffect(() => {
    if (!live || !busy) return;
    const update = (patch: Partial<Message>) =>
      setMessages((list) =>
        list.map((m) => (m.id === live.id ? { ...m, ...patch } : m)),
      );
    const words = live.answer.split(" ").length;
    const tick = () => {
      const step = STEPS.indexOf(live.phase as (typeof STEPS)[number]);
      if (step >= 0) return update({ phase: STEPS[step + 1] ?? "writing" });
      const shown = reduced ? words : live.shown + 1;
      if (shown < words) return update({ shown });
      update({ shown, phase: "done" });
      setChanges(true);
      drain();
    };
    const timer = setTimeout(
      tick,
      live.phase !== "writing" ? (reduced ? 200 : STEP_MS) : WORD_MS,
    );
    return () => clearTimeout(timer);
  });

  useEffect(() => {
    scroller.current?.scrollTo({
      top: scroller.current.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [messages, reduced]);

  const submit = (submission: Submission) => {
    if (submission.whenBusy) {
      setQueue((list) => [
        ...list,
        {
          id: crypto.randomUUID(),
          text: submission.text,
          mode: submission.whenBusy ?? "queue",
        },
      ]);
      return;
    }
    start(submission.text, describe(submission));
  };

  const stop = async () => {
    await new Promise((resolve) => setTimeout(resolve, reduced ? 0 : 700));
    setMessages((list) =>
      list.map((m) => (m.id === live?.id ? { ...m, phase: "stopped" } : m)),
    );
    drain();
  };

  const reset = () => {
    setMessages([]);
    setQueue([]);
    setChanges(false);
  };

  const strips: Strip[] = [
    { kind: "usage", percent: 72 },
    ...(changes ? [{ kind: "changes", files: CHANGED } as const] : []),
    ...(queue.length
      ? [
          {
            kind: "queue",
            messages: queue,
            onSteer: (id: string) =>
              setQueue((list) =>
                list.map((m) => (m.id === id ? { ...m, mode: "steer" } : m)),
              ),
            onEdit: (id: string, text: string) =>
              setQueue((list) =>
                list.map((m) => (m.id === id ? { ...m, text } : m)),
              ),
            onRemove: (id: string) =>
              setQueue((list) => list.filter((m) => m.id !== id)),
          } as const,
        ]
      : []),
  ];

  return (
    <div className="tf-chat mx-auto flex h-full max-w-2xl flex-col justify-center gap-3 px-1 py-12 text-ch-ink sm:px-4">
      {messages.length > 0 && (
        <>
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-1.5 self-end rounded-full bg-popover px-3 py-1.5 text-xs text-ch-ink-muted hover:text-ch-ink"
          >
            <RotateCcw size={12} aria-hidden="true" /> New chat
          </button>
          <div
            ref={scroller}
            aria-label="Conversation"
            className="no-scrollbar min-h-0 overflow-y-auto px-2 py-3"
          >
            <ol className="mx-auto flex max-w-2xl flex-col gap-6">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.li
                    key={m.id}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={SPRING}
                    className="flex flex-col gap-3"
                  >
                    <div className="ml-auto max-w-[85%] rounded-2xl bg-ch-tonal px-4 py-2.5 text-sm">
                      <p className="whitespace-pre-wrap">{m.prompt}</p>
                      <p className="mt-1 text-xs text-ch-ink-subtle">
                        {m.meta}
                      </p>
                    </div>
                    <AiStatus
                      state={m.phase === "stopped" ? "error" : m.phase}
                      label={m.phase === "stopped" ? "Stopped" : undefined}
                      timer
                    />
                    {m.shown > 0 && (
                      <p className="text-sm leading-relaxed text-ch-ink">
                        {m.answer.split(" ").slice(0, m.shown).join(" ")}
                      </p>
                    )}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </div>
        </>
      )}

      <div className="w-full shrink-0">
        <PromptComposer
          placeholder={
            busy ? "Guide the agent while it works, or press ⌘↵ to queue" : "Ask the agent to build something"
          }
          onSubmit={submit}
          busy={busy}
          busyPolicy="steerable"
          onStop={stop}
          attach={{}}
          model={{ catalog: DEMO_MODELS, value: model, onChange: setModel }}
          permission={{ value: permission, onChange: setPermission }}
          strips={strips}
          context={context}
          tray={{ directory, repo, host }}
        />
      </div>
    </div>
  );
}
