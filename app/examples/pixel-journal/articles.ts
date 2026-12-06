import type { GlyphName } from "./glyphs";

export const topics = ["All", "Agents", "Engineering", "Playbooks", "Skills", "Tutorials"] as const;
export type Topic = (typeof topics)[number];

export type Article = {
  slug: string;
  title: string;
  topic: Exclude<Topic, "All">;
  date: string;
  minutes: number;
  author: string;
  glyph: GlyphName;
};

export const shippingGuide: Article = { slug: "the-work-after-you-open-a-pr", title: "A practical guide to shipping with Claude Code", topic: "Playbooks", date: "Nov 24, 2026", minutes: 16, author: "Addy Osmani", glyph: "list" };

export const articles: Article[] = [
  shippingGuide,
  { slug: "chaos-loop-claude-docs-launch", title: "Using a \"chaos loop\" to harden the Claude Docs launch: 60 server errors across billions of requests", topic: "Engineering", date: "Nov 17, 2026", minutes: 9, author: "Vivek Nair", glyph: "bug" },
  { slug: "how-the-claude-code-team-thinks-about-verification", title: "How the Claude Code team thinks about verification", topic: "Engineering", date: "Nov 16, 2026", minutes: 10, author: "Addy Osmani", glyph: "check" },
  { slug: "safely-scaling-multi-agent-teams-with-fable-5-2", title: "Safely scaling multi-agent teams with Claude Fable 5.2", topic: "Agents", date: "Nov 09, 2026", minutes: 12, author: "Barry Zhang, Tianyi Peng, Elle Najt, Keller Scholl, and Lance Martin", glyph: "flask" },
  { slug: "which-claude-model-should-you-build-with", title: "Which Claude model should you build with? Fable, Opus, Sonnet, or Haiku", topic: "Playbooks", date: "Nov 09, 2026", minutes: 15, author: "Addy Osmani", glyph: "steps" },
  { slug: "solving-code-review-at-anthropic", title: "How the Claude Code team does code review", topic: "Engineering", date: "Oct 15, 2026", minutes: 14, author: "Addy Osmani, Morgan Westlee Lunt, and Qing Wang", glyph: "glasses" },
  { slug: "building-effective-agent-automations", title: "Building effective agent automations", topic: "Agents", date: "Oct 08, 2026", minutes: 9, author: "Lance Martin and CJ Avilla", glyph: "mail" },
  { slug: "claude-code-in-the-cloud", title: "Claude Code in the cloud: a field guide to cloud sessions", topic: "Playbooks", date: "Oct 06, 2026", minutes: 18, author: "Addy Osmani", glyph: "globe" },
  { slug: "getting-started-with-claude-code-mods", title: "Getting started with Claude Code mods", topic: "Tutorials", date: "Oct 01, 2026", minutes: 11, author: "Addy Osmani", glyph: "puzzle" },
  { slug: "automating-eval-design-and-hillclimbing", title: "Automating eval design and hillclimbing with Claude", topic: "Playbooks", date: "Sep 28, 2026", minutes: 12, author: "Lance Martin", glyph: "steps" },
  { slug: "building-with-claude-sonnet-5-5", title: "Building with Claude Sonnet 5.5", topic: "Playbooks", date: "Sep 28, 2026", minutes: 9, author: "Addy Osmani", glyph: "gear" },
  { slug: "spending-your-effort", title: "Using Claude Code: Spending your effort", topic: "Engineering", date: "Sep 25, 2026", minutes: 8, author: "Thariq Shihipar", glyph: "hourglass" },
  { slug: "what-a-task-costs-on-opus-5-5", title: "What a task costs on Opus 5.5", topic: "Playbooks", date: "Sep 25, 2026", minutes: 21, author: "Addy Osmani", glyph: "pig" },
  { slug: "how-we-made-claude-ai-faster", title: "How we made claude.ai 3x faster in two weeks", topic: "Engineering", date: "Sep 23, 2026", minutes: 15, author: "Raymond Wang, Sam Attard, and Issac G.", glyph: "meter" },
  { slug: "getting-the-most-out-of-opus-5-5", title: "Getting the most out of Opus 5.5 in Claude and Claude Code", topic: "Playbooks", date: "Sep 22, 2026", minutes: 9, author: "Addy Osmani", glyph: "compass" },
  { slug: "the-new-rules-of-context-engineering-for-claude-5-generation-models", title: "The new rules of context engineering for Claude 5 generation models", topic: "Engineering", date: "Jul 24, 2026", minutes: 7, author: "Thariq Shihipar", glyph: "file" },
  { slug: "lessons-from-building-claude-code-how-we-use-skills", title: "Lessons from building Claude Code: How we use skills", topic: "Skills", date: "Jun 03, 2026", minutes: 11, author: "Thariq Shihipar", glyph: "case" },
  { slug: "a-harness-for-every-task-dynamic-workflows-in-claude-code", title: "A harness for every task: dynamic workflows in Claude Code", topic: "Agents", date: "Jun 02, 2026", minutes: 11, author: "Thariq Shihipar and Sid Bidasaria", glyph: "list" },
  { slug: "using-claude-code-the-unreasonable-effectiveness-of-html", title: "Using Claude Code: The unreasonable effectiveness of HTML", topic: "Playbooks", date: "May 20, 2026", minutes: 9, author: "Thariq Shihipar", glyph: "window" },
  { slug: "lessons-from-building-claude-code-prompt-caching-is-everything", title: "Lessons from building Claude Code: Prompt caching is everything", topic: "Engineering", date: "Apr 30, 2026", minutes: 6, author: "Thariq Shihipar", glyph: "watch" },
  { slug: "seeing-like-an-agent", title: "Seeing like an agent: how we design tools in Claude Code", topic: "Agents", date: "Apr 10, 2026", minutes: 7, author: "Thariq Shihipar", glyph: "eye" },
];
