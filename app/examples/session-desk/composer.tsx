import { useState } from "react";
import { ChevronDown, CornerDownLeft, Mic, Plus } from "lucide-react";
import { DeskMenu } from "./menu";

const modes = ["Ask permissions", "Accept edits", "Plan mode", "Auto mode", "Bypass permissions"];
const pills = ["Ask", "Accept edits", "Plan", "Auto", "Bypass"];
const models = ["Opus", "Sonnet", "Haiku", "Fable"];
const placeholder = "Describe a task or ask a question";

export function Composer({ onSend, newSession }: { onSend: (text: string) => void; newSession: boolean }) {
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState(3), [model, setModel] = useState(0);
  function send() {
    const text = draft.trim();
    if (!text) return;
    onSend(text); setDraft("");
  }
  return <div className="sd-column sd-composer-wrap"><form className="sd-input" onSubmit={e => { e.preventDefault(); send(); }}>
    <textarea rows={1} autoFocus={newSession} value={draft} onChange={e => setDraft(e.target.value)} aria-label={placeholder} placeholder={placeholder} onKeyDown={e => {
      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
    }}/><button disabled={!draft.trim()} aria-label="Send"><CornerDownLeft size={15}/></button>
  </form><div className="sd-toolbar">
    <div><button disabled aria-label="Attach"><Plus size={14}/></button><button disabled aria-label="Dictate"><Mic size={14}/><ChevronDown size={12}/></button>
      <DeskMenu className="sd-mode" heading="Mode" keys="⇧⌘M" choices={modes.map((label,i) => ({ label, key: String(i+1), picked: i === mode, act: () => setMode(i) }))}>{pills[mode]}</DeskMenu>
    </div><div><DeskMenu className="sd-model" heading="Models" keys="⇧⌘I" align="end" choices={models.map((label,i) => ({ label, key: String(i+1), picked: i === model, act: () => setModel(i) }))}>{models[model]}</DeskMenu>
      <span className="sd-effort">Extra high</span><span className="sd-meter" aria-label="Context usage: 56%" title="Context usage: 56%"/>
    </div>
  </div></div>;
}
