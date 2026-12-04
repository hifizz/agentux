export const models = [
  { name: "Claude Opus 5.5", provider: "AWS Bedrock", region: "us-east-1", price: "$5 / $25", duration: 1600, cost: 0, result: "Rate limited · 429" },
  { name: "GPT-6", provider: "Azure OpenAI", region: "Sweden Central", price: "$1.25 / $10", duration: 5000, cost: 0.0006, result: "Timed out" },
  { name: "Gemini 3.8 Pro", provider: "Google Vertex", region: "europe-west4", price: "$1.25 / $5", duration: 1900, cost: 0.0021, result: "Answered · 412 tokens" },
  { name: "Grok 4", provider: "xAI", region: "us-west", price: "$3 / $15", duration: 0, cost: 0, result: "Not needed" },
] as const;

export type Status = "waiting" | "trying" | "failed" | "answered" | "skipped";
export const deadline = 5000;
export const time = (ms: number) => ms < 1000 ? `${Math.round(ms / 10) * 10}ms` : `${(ms / 1000).toFixed(1)}s`;
export const money = (cost: number) => cost === 0 ? "$0" : cost < 0.0001 ? "<$0.0001" : `$${cost.toFixed(4)}`;

export function frame(now: number) {
  const elapsed = now % 13000 - 800;
  let start = 0;
  const rows = models.map((model, i) => {
    const ms = Math.max(0, Math.min(elapsed - start, model.duration));
    const status: Status = elapsed < start ? "waiting" : !model.duration ? "skipped" : ms < model.duration ? "trying" : i === 2 ? "answered" : "failed";
    start += model.duration;
    return { model, status, ms, cost: model.duration ? ms / model.duration * model.cost : 0 };
  });
  const active = rows.findIndex(row => row.status === "trying");
  const answered = rows.some(row => row.status === "answered");
  return { rows, active, answered, attempts: answered ? 3 : active + 1, duration: time(Math.max(0, Math.min(elapsed, start))), cost: money(rows.reduce((n,r) => n + r.cost, 0)) };
}
export type Run = ReturnType<typeof frame>;
