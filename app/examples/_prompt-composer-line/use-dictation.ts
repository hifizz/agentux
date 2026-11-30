import { useCallback, useEffect, useRef, useState } from "react";

export type Transcribe = (emit: (text: string) => void) => () => void;

export function useDictation(transcribe: Transcribe | undefined, onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const stopSource = useRef<(() => void) | null>(null);
  const emit = useRef(onText);

  useEffect(() => {
    emit.current = onText;
  });

  useEffect(() => {
    if (!listening) return;
    const startedAt = Date.now();
    const id = window.setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 250);
    return () => window.clearInterval(id);
  }, [listening]);

  const stop = useCallback(() => {
    stopSource.current?.();
    stopSource.current = null;
    setListening(false);
  }, []);

  const start = useCallback(() => {
    if (stopSource.current) return;
    setSeconds(0);
    stopSource.current = transcribe?.((text) => emit.current(text)) ?? (() => {});
    setListening(true);
  }, [transcribe]);

  useEffect(() => () => stopSource.current?.(), []);

  return { listening, seconds, start, stop };
}

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
