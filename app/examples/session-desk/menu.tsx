import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import { Menu } from "@base-ui/react/menu";
import { Check } from "lucide-react";

export const MenuHost = createContext<RefObject<HTMLDivElement | null> | null>(null);
export type Choice = { label: string; key: string; picked?: boolean; icon?: ReactNode; act: () => void };

type Props = {
  children: ReactNode;
  label?: string;
  heading?: string;
  keys?: string;
  className: string;
  choices: Choice[];
  align?: "start" | "end";
};

export function DeskMenu({ children, label, heading, keys, className, choices, align = "start" }: Props) {
  const host = useContext(MenuHost);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <Menu.Root open={open} onOpenChange={setOpen} modal={false}>
    <Menu.Trigger ref={trigger} className={className} aria-label={label}>{children}</Menu.Trigger>
    <Menu.Portal container={host}>
      <Menu.Positioner side={heading ? "top" : "bottom"} align={align} alignOffset={heading && align === "end" ? -8 : 0} sideOffset={heading ? 14 : 3} className="sd-menu-position">
        <Menu.Popup finalFocus={() => trigger.current ?? false} className="sd-menu" data-small={!heading || undefined} onKeyDown={e => {
          const choice = choices.find(c => c.key.toLowerCase() === e.key.toLowerCase());
          if (!choice || e.metaKey || e.ctrlKey) return;
          e.preventDefault(); choice.act(); setOpen(false); trigger.current?.focus();
        }}>
          {heading && <div className="sd-menu-heading">{heading}<span>{keys?.split("").map(k => <kbd key={k}>{k}</kbd>)}</span></div>}
          {choices.map(c => <Menu.Item key={c.label} className="sd-menu-item" onClick={c.act}>
            {c.icon}<span>{c.label}</span>{c.picked && <Check size={14}/>}<small>{c.key}</small>
          </Menu.Item>)}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>;
}
