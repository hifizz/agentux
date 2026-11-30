import { MessageCircleMore, Mic, MicOff, Phone, Settings } from "lucide-react";
import { BlobIcon } from "./icons";

const DOTS = Array.from({ length: 14 }, (_, i) => i);

export function VoiceBar({
  muted,
  onMute,
  onSettings,
  onText,
  onEnd,
}: {
  muted: boolean;
  onMute: () => void;
  onSettings?: () => void;
  onText: () => void;
  onEnd: () => void;
}) {
  return (
    <div className="pl__call" role="group" aria-label="Voice mode">
      <BlobIcon className="pl__blob" />
      <span className="pl__trail" data-muted={muted || undefined} aria-hidden>
        {DOTS.map((i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </span>
      <button type="button" className="pl__btn pl__btn--lg" aria-label="Voice settings" onClick={onSettings}>
        <Settings size={18} strokeWidth={1.75} aria-hidden />
      </button>
      <button type="button" className="pl__btn pl__btn--lg" aria-label="Switch to text" onClick={onText}>
        <MessageCircleMore size={18} strokeWidth={1.75} aria-hidden />
      </button>
      <button type="button" className="pl__btn pl__btn--lg" aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} onClick={onMute}>
        {muted ? <MicOff size={18} strokeWidth={1.75} aria-hidden /> : <Mic size={18} strokeWidth={1.75} aria-hidden />}
      </button>
      <button type="button" className="pl__btn pl__btn--lg pl__btn--end" aria-label="End voice mode" onClick={onEnd}>
        <Phone size={18} strokeWidth={1.75} className="pl__hangup" aria-hidden />
      </button>
    </div>
  );
}
