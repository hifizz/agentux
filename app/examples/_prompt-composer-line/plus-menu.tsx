import { useEffect, useRef, type KeyboardEvent } from "react";
import { Paperclip } from "lucide-react";
import { RecordIcon } from "./icons";

export function PlusMenu({
  anchor,
  onClose,
  onAttach,
  onTeach,
}: {
  anchor: React.RefObject<HTMLElement | null>;
  onClose: (restoreFocus: boolean) => void;
  onAttach: () => void;
  onTeach: () => void;
}) {
  const menu = useRef<HTMLDivElement>(null);
  const items = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    items()[0]?.focus();
    const down = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menu.current?.contains(target) && !anchor.current?.contains(target)) onClose(false);
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [anchor, onClose]);

  const onKeyDown = (e: KeyboardEvent) => {
    const list = items();
    const at = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      onClose(e.key === "Escape");
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      list[(at + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]?.focus();
    }
  };

  const pick = (run: () => void) => () => {
    onClose(false);
    run();
  };

  return (
    <div ref={menu} role="menu" aria-label="Add" className="pl__menu" onKeyDown={onKeyDown}>
      <button type="button" role="menuitem" className="pl__item" onClick={pick(onAttach)}>
        <Paperclip size={16} strokeWidth={1.75} aria-hidden />
        Attach files
      </button>
      <button type="button" role="menuitem" className="pl__item" onClick={pick(onTeach)}>
        <RecordIcon className="pl__record" />
        Teach a task
      </button>
    </div>
  );
}
