import { cx } from "./cx";

export function Shortcut({ keys, className }: { keys: readonly string[]; className?: string }) {
  return (
    <span aria-hidden className={cx("ml-2 inline-flex items-center gap-0.5", className)}>
      {keys.map((key) => (
        <kbd key={key} className="min-w-4 rounded-[4px] bg-current/15 px-1 text-center font-sans text-ch-micro opacity-80">
          {key}
        </kbd>
      ))}
    </span>
  );
}
