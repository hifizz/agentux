"use client";

import { useEffect, useState } from "react";
import Stage from "@/components/examples/Stage";
import { ContextBreakdown, ContextSummary, ContextUsage, TokenCount, usedTokens, type ContextSegment, type ContextVariant } from "../prompt-composer/composer";
import { CONTEXT } from "../prompt-composer/fixtures";

export default function Demo() {
  const [segments, setSegments] = useState<readonly ContextSegment[]>(CONTEXT.segments);
  const grow = (id: string, by: number) => setSegments((list) => list.map((s) => (s.id === id ? { ...s, tokens: s.tokens + by } : s)));
  const [variant, setVariant] = useState<ContextVariant>("breakdown");
  const [cache, setCache] = useState(299);
  useEffect(() => {
    const id = setInterval(() => setCache((n) => Math.max(n - 1, 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const used = usedTokens(segments);
  const context = { ...CONTEXT, segments, variant, cacheSeconds: cache };
  return (
    <Stage
      align="center"
      status={`${Math.round((used / CONTEXT.window) * 100)}% of the window used`}
      actions={[
        { label: "Breakdown", pressed: variant === "breakdown", onClick: () => setVariant("breakdown") },
        { label: "Summary", pressed: variant === "summary", onClick: () => setVariant("summary") },
        { label: "Add a turn", onClick: () => (grow("messages", 14_000), setCache(299)) },
        { label: "Attach a file", onClick: () => grow("files", 22_000) },
        { label: "Compact", onClick: () => setSegments((list) => list.map((s) => (s.id === "messages" ? { ...s, tokens: 6_000 } : s))) },
      ]}
      onReplay={() => (setSegments(CONTEXT.segments), setCache(299))}
      replayLabel="Reset"
    >
      <div className="flex flex-wrap items-center justify-center gap-4">
        <TokenCount used={used} window={CONTEXT.window} />
        <span className="flex items-center gap-1 text-ch-caption text-ch-ink-subtle">
          Hover or focus <ContextUsage {...context} />
        </span>
        <TokenCount used={164_000} window={200_000} />
        <TokenCount used={193_000} window={200_000} />
      </div>
      <div className="mx-auto w-full max-w-sm rounded-ch-card border border-ch-line bg-ch-surface shadow-ch-bar">
        {variant === "summary" ? <ContextSummary {...context} /> : <ContextBreakdown {...context} />}
      </div>
    </Stage>
  );
}
