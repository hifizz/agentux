import { schedule } from "./schedule";

const prefixes = "north blue bright silver cedar lumen vertex harbor pixel orbit maple atlas nimbus quartz river summit".split(" ");
const suffixes = "wind stack labs works flow forge grid scale loop field line base path sync ware".split(" ");
const endings = ["io", "com", "ai", "co"];
const results = [
  "Series B · 214 people · CTO found", "Seed · 18 people · founder email found",
  "Public · 3,400 people · VP Eng found", "Series A · 62 people · Head of Data found",
  "Bootstrapped · 9 people · CEO found", "Series C · 540 people · CIO found",
];
const failures = new Map([[61, "Timed out after 30s"], [143, "The website blocked the crawler"], [208, "Rate limited by the enrichment API (429)"]]);
export const statuses = ["done", "running", "retrying", "failed"] as const;
export type Status = typeof statuses[number] | "queued";
export const tasks = schedule.map(([worker,start,duration,microdollars,retryAfter], i) => ({
  name: prefixes[i % 16] + suffixes[Math.floor(i / 16)] + "." + endings[i % 4],
  worker, start, duration, cost: microdollars / 1e6, retryAfter, failure: failures.get(i), result: results[i % results.length],
}));
const batchEnd = Math.max(...tasks.map(t => t.start + t.duration));
const retryDuration = 1400;
const autoRetry = batchEnd + 1800;
export const hold = 4500;
export type Retries = ReadonlyMap<number, number>;
export const money = (value: number) => value === 0 ? "$0" : "$" + value.toFixed(value < .01 ? 3 : 2);
export const time = (ms: number) => ms < 1000 ? Math.round(ms) + "ms" : (ms / 1000).toFixed(ms < 10000 ? 1 : 0) + "s";

function attempt(index: number, now: number, retries: Retries) {
  const task = tasks[index], elapsed = Math.max(0, Math.min(now - task.start, task.duration));
  const retry = task.failure ? retries.get(index) ?? autoRetry : Infinity;
  if (now >= retry) {
    const ms = Math.min(retryDuration, now - retry);
    return { status: ms === retryDuration ? "done" : "running", elapsed: ms, cost: task.cost + .006 * ms / retryDuration, tries: 3 } as const;
  }
  const tryingAgain = task.retryAfter !== undefined && elapsed >= task.retryAfter;
  const status: Status = now <= task.start ? "queued" : elapsed === task.duration ? task.failure ? "failed" : "done" : tryingAgain ? "retrying" : "running";
  return { status, elapsed, cost: task.cost * elapsed / task.duration, tries: tryingAgain ? 2 : 1 };
}

export const finishTime = (retries: Retries) => Math.max(batchEnd, ...Array.from(failures.keys(), i => (retries.get(i) ?? autoRetry) + retryDuration));

export function batch(now: number, retries: Retries) {
  const cells = tasks.map((_,i) => attempt(i,now,retries));
  const counts = { done: 0, failed: 0, running: 0, retrying: 0, queued: 0 };
  let spent = 0, finishedTime = 0;
  for (const cell of cells) {
    counts[cell.status]++;
    spent += cell.cost;
    if (cell.status === "done" || cell.status === "failed") finishedTime += cell.elapsed;
  }
  const settled = counts.done + counts.failed, complete = settled === cells.length;
  const end = finishTime(retries);
  const eta = settled < 3 ? time(now) + " so far" : "~" + time(finishedTime / settled * (cells.length - settled) / 16) + " left";
  return { cells, counts, spent, complete, end, timing: complete ? "Finished in " + time(counts.failed ? batchEnd : end) : eta };
}
export type Batch = ReturnType<typeof batch>;
