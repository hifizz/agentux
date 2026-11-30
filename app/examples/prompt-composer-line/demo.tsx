"use client";

import { useState } from "react";
import Stage from "@/components/examples/Stage";
import { PromptComposerLine, type Transcribe } from "../_prompt-composer-line/prompt-composer-line";

const PHRASES = ["你好", "你好", "你好", "你好。"];
const IDLE = "Type and press Enter, click the mic to dictate, or open the plus menu.";

const transcribe: Transcribe = (emit) => {
  let n = 0;
  const id = window.setInterval(() => emit(PHRASES[n++ % PHRASES.length]), 1600);
  return () => window.clearInterval(id);
};

export default function Demo() {
  const [status, setStatus] = useState(IDLE);
  return (
    <Stage status={status}>
      <div className="flex justify-center">
        <PromptComposerLine
          placeholder="Message 独立开发大佬"
          transcribe={transcribe}
          onSend={(text) => setStatus(`Sent: ${text}`)}
          onAttach={(files) => setStatus(`Attached ${files.length} ${files.length === 1 ? "file" : "files"}`)}
          onTeach={() => setStatus("Teach a task started")}
          onVoiceChange={(active) => setStatus(active ? "Voice mode is on. Chat returns to text, the red button ends it." : IDLE)}
        />
      </div>
    </Stage>
  );
}
