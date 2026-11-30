import { ArrowRight } from "lucide-react";
import { CloseIcon } from "@/app/examples/_shared/ui/icons";
import { Button } from "@/app/examples/_shared/ui/button";
import { Tooltip } from "@/app/examples/_shared/ui/tooltip";
import type { ChildStrip } from "../../types";
import { StripRow } from "./strip-row";

export type ChildStripViewProps = { strip: ChildStrip };

export function ChildStripView({ strip }: ChildStripViewProps) {
  return (
    <StripRow
      icon={<ArrowRight className="size-3.5" aria-hidden />}
      actions={
        strip.onDetach && (
          <Tooltip label="Detach parent context">
            <Button variant="icon" aria-label="Detach parent context" onClick={strip.onDetach} className="-mr-1 size-5">
              <CloseIcon className="size-3" />
            </Button>
          </Tooltip>
        )
      }
    >
      <span className="text-ch-ink-muted">Includes context from parent: </span>
      <button
        type="button"
        onClick={strip.onOpenParent}
        className="ch-color-ease ch-focus min-w-0 cursor-pointer truncate rounded-xs align-bottom text-ch-ink underline underline-offset-2 outline-none hover:text-ch-link"
      >
        {strip.parent.title}
      </button>
    </StripRow>
  );
}
