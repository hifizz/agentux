"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUp, Plus } from "lucide-react";
import { MicIcon, WaveIcon } from "./icons";
import { PlusMenu } from "./plus-menu";
import { clock, useDictation, type Transcribe } from "./use-dictation";
import { VoiceBar } from "./voice-bar";
import "./prompt-composer-line.css";

export type { Transcribe };

export type PromptComposerLineProps = {
  placeholder?: string;
  onSend?: (text: string) => void;
  onAttach?: (files: File[]) => void;
  onTeach?: () => void;
  onVoiceChange?: (active: boolean) => void;
  transcribe?: Transcribe;
  className?: string;
};

const HOLD_MS = 350;

function Tip({ tip, children }: { tip: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="pl__tipped">
      {children}
      <span role="tooltip" className="pl__tip">
        {tip}
      </span>
    </span>
  );
}

export function PromptComposerLine({ placeholder = "Message", onSend, onAttach, onTeach, onVoiceChange, transcribe, className }: PromptComposerLineProps) {
  const [value, setValue] = useState("");
  const [menu, setMenu] = useState(false);
  const [voice, setVoice] = useState(false);
  const [muted, setMuted] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const files = useRef<HTMLInputElement>(null);
  const plus = useRef<HTMLButtonElement>(null);
  const heldAt = useRef<number | null>(null);
  const dictation = useDictation(transcribe, (text) => setValue((v) => v + text));
  const { listening, seconds, start, stop } = dictation;
  const hasText = value.trim().length > 0;

  const closeMenu = (restoreFocus: boolean) => {
    setMenu(false);
    if (restoreFocus) plus.current?.focus();
  };

  const changeVoice = (active: boolean) => {
    stop();
    setMenu(false);
    setMuted(false);
    setVoice(active);
    onVoiceChange?.(active);
    if (!active) requestAnimationFrame(() => input.current?.focus());
  };

  const submit = () => {
    stop();
    if (!hasText) return;
    onSend?.(value.trim());
    setValue("");
    input.current?.focus();
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) submit();
  };

  const onRootKeyDown = (e: KeyboardEvent) => {
    if (voice || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "d") return;
    e.preventDefault();
    if (e.repeat) return;
    if (listening) return stop();
    heldAt.current = Date.now();
    start();
  };

  const onRootKeyUp = (e: KeyboardEvent) => {
    if (heldAt.current === null || !["d", "D", "Meta", "Control"].includes(e.key)) return;
    if (Date.now() - heldAt.current > HOLD_MS) stop();
    heldAt.current = null;
  };

  return (
    <div className={`pl${className ? ` ${className}` : ""}`} onKeyDown={onRootKeyDown} onKeyUp={onRootKeyUp}>
      {voice ? (
        <VoiceBar muted={muted} onMute={() => setMuted((m) => !m)} onText={() => changeVoice(false)} onEnd={() => changeVoice(false)} />
      ) : (
        <>
          {menu && (
            <PlusMenu
              anchor={plus}
              onClose={closeMenu}
              onAttach={() => files.current?.click()}
              onTeach={() => onTeach?.()}
            />
          )}
          <div className="pl__bar">
            <button
              ref={plus}
              type="button"
              className="pl__btn"
              aria-label="Add"
              aria-haspopup="menu"
              aria-expanded={menu}
              onClick={() => setMenu((open) => !open)}
            >
              <Plus size={16} strokeWidth={2} aria-hidden />
            </button>
            <input
              ref={input}
              className="pl__input"
              type="text"
              value={value}
              placeholder={listening ? "Listening…" : placeholder}
              aria-label={placeholder}
              autoComplete="off"
              enterKeyHint="send"
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onInputKey}
            />
            {listening ? (
              <button type="button" className="pl__rec" aria-label={`Stop dictation, ${clock(seconds)}`} onClick={stop}>
                <span className="pl__stop" aria-hidden />
                <span className="pl__time">{clock(seconds)}</span>
                <span className="pl__level" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <i key={i} style={{ "--i": i } as React.CSSProperties} />
                  ))}
                </span>
              </button>
            ) : (
              <Tip
                tip={
                  <>
                    Click or hold <kbd>⌘</kbd>
                    <kbd>D</kbd> to dictate
                  </>
                }
              >
                <button type="button" className="pl__btn pl__btn--ghost" aria-label="Dictate" onClick={start}>
                  <MicIcon />
                </button>
              </Tip>
            )}
            {hasText || listening ? (
              <button type="button" className="pl__btn pl__btn--accent pl__swap" aria-label="Send" onClick={submit}>
                <ArrowUp size={16} strokeWidth={2.25} aria-hidden />
              </button>
            ) : (
              <Tip tip="Voice mode">
                <button type="button" className="pl__btn pl__btn--accent pl__swap" aria-label="Voice mode" onClick={() => changeVoice(true)}>
                  <WaveIcon />
                </button>
              </Tip>
            )}
          </div>
          <input
            ref={files}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files?.length) onAttach?.(Array.from(e.target.files));
              e.target.value = "";
            }}
          />
        </>
      )}
    </div>
  );
}
