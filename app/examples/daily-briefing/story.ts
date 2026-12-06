export type Thread = "brief" | "opening" | "meeting" | "pulse";

type Chapter = {
  name: string;
  detail: string;
  thread: Thread;
  from: number;
  to: number;
};
export const chapters: Chapter[] = [
  {
    name: "Knows what needs you",
    detail:
      "Get a morning brief and a draft of your next steps. Then it stays quiet until something needs you.",
    thread: "brief",
    from: 0,
    to: 5.85,
  },
  {
    name: "Takes on large tasks",
    detail:
      "Hand off the opening checklist or a meeting deck, and get a message when the work is done.",
    thread: "opening",
    from: 0,
    to: 9.5,
  },
  {
    name: "The assistant you already use",
    detail:
      "Your memory, skills, and connected apps are there from the first message, all in one thread.",
    thread: "meeting",
    from: 0,
    to: 19.5,
  },
  {
    name: "You approve",
    detail:
      "You get the final say before sensitive operations like sending a message or making a payment.",
    thread: "meeting",
    from: 19.5,
    to: 24.5,
  },
  {
    name: "Safety built in",
    detail:
      "Approvals, logins, and checks happen on your own cloud computer, so sensitive details stay private.",
    thread: "pulse",
    from: 0,
    to: 7.3,
  },
  {
    name: "You see what it’s doing",
    detail:
      "See what your assistant has done and what it’s working on, and steer it as it goes.",
    thread: "pulse",
    from: 7.3,
    to: 17.6,
  },
];

type Row = { at: number; until?: number; gap?: number } & (
  | { kind: "label" | "reply" | "user"; text: string }
  | {
      kind:
        | "dots"
        | "digest"
        | "payment"
        | "deck"
        | "memo"
        | "email"
        | "dashboard"
        | "choices";
    }
);

const ask =
  "Make me a page I can check every morning. How is the business doing, and where should I look?";
const send = "Great. Send the deck to Elena at Alder.";
export const threads: Record<Thread, Row[]> = {
  brief: [
    { at: 2.3, kind: "label", text: "Morning brief" },
    { at: 2.3, kind: "digest", gap: 0 },
  ],
  opening: [
    { at: 0, kind: "label", text: "Chicago café opening" },
    {
      at: 0,
      kind: "reply",
      gap: 0,
      text: "Our Chicago café opens in 26 days. I put together the checklist from our last two openings: 41 items.",
    },
    { at: 0, until: 0.895, kind: "dots" },
    {
      at: 0.895,
      kind: "reply",
      text: "33 are ready or on track. I’m watching 7. One needs a decision today.",
    },
    { at: 0.895, until: 1.785, kind: "dots" },
    {
      at: 1.785,
      kind: "reply",
      text: "Health permit: the county form is ready. The filing fee is $640.",
    },
    { at: 1.785, until: 2.485, kind: "dots" },
    { at: 2.485, kind: "payment" },
    { at: 5.4, until: 6.8, kind: "dots", gap: 24.3 },
    {
      at: 6.8,
      kind: "reply",
      gap: 24.3,
      text: "Paid. The inspection comes next. I requested November 6 or 7.",
    },
    { at: 6.8, until: 7.85, kind: "dots" },
    {
      at: 7.85,
      kind: "reply",
      text: "One update: the espresso machine will arrive November 10. Tight, but workable. I’ll keep an eye on it.",
    },
  ],
  meeting: [
    { at: 0, kind: "label", text: "Series A: Alder Ventures" },
    {
      at: 0,
      kind: "reply",
      gap: 0,
      text: "Alder’s partner meeting is Thursday at 10. Here’s the latest on the round.",
    },
    { at: 0, until: 0.915, kind: "dots" },
    {
      at: 0.915,
      kind: "reply",
      text: "Deck: updated with Q3, 12 slides. Slides 6 and 9 need a second look.",
    },
    { at: 0.915, until: 1.615, kind: "dots" },
    { at: 1.615, kind: "deck" },
    { at: 1.615, until: 2.77, kind: "dots" },
    {
      at: 2.77,
      kind: "reply",
      text: "Data room: 23 of 26 files are in. Still missing the cap table export, the Chicago lease, and the Q3 board minutes.",
    },
    { at: 2.77, until: 3.675, kind: "dots" },
    {
      at: 3.675,
      kind: "reply",
      text: "I can get the first two now. The minutes need your approval.",
    },
    { at: 5.4, kind: "user", gap: 24.3, text: "Get them." },
    { at: 6.3, until: 7.7, kind: "dots", gap: 24.3 },
    { at: 7.7, kind: "reply", gap: 24.3, text: "Done. 25 of 26." },
    { at: 7.7, until: 8.98, kind: "dots" },
    {
      at: 8.98,
      kind: "reply",
      text: "Prep: I read up on all 6 Alder partners and their last 3 consumer deals. Expect questions on café payback and subscriber churn.",
    },
    { at: 8.98, until: 9.915, kind: "dots" },
    {
      at: 9.915,
      kind: "reply",
      text: "I drafted answers to both using your numbers. It’s a two-minute read.",
    },
    { at: 9.915, until: 10.615, kind: "dots" },
    { at: 10.615, kind: "memo" },
    { at: 13.3, kind: "user", gap: 24.3, text: "Slide 6 feels busy." },
    { at: 14.2, until: 15.6, kind: "dots", gap: 24.3 },
    {
      at: 15.6,
      kind: "reply",
      gap: 24.3,
      text: "Split it in two: café revenue first, café margin next. Better?",
    },
    { at: 17.4, kind: "user", gap: 24.3, text: send },
    { at: 18.3, until: 19.7, kind: "dots", gap: 24.3 },
    {
      at: 19.7,
      kind: "reply",
      gap: 24.3,
      text: "Draft is ready with the data room link. Send it from you?",
    },
    { at: 19.7, until: 20.4, kind: "dots" },
    { at: 20.4, kind: "email" },
  ],
  pulse: [
    { at: 1.6, kind: "user", gap: 0, text: ask },
    { at: 2.5, until: 3.9, kind: "dots", gap: 24.3 },
    { at: 3.9, kind: "label", gap: 24.3, text: "Marlow Pulse" },
    {
      at: 3.9,
      kind: "reply",
      gap: 0,
      text: "On it. Bringing together your point of sale, shop, CRM, support inbox, payroll, and bank.",
    },
    { at: 3.9, until: 4.9, kind: "dots" },
    {
      at: 4.9,
      kind: "reply",
      text: "Here’s Marlow Pulse. It refreshes at 5:30 each morning, before your brief.",
    },
    { at: 4.9, until: 5.6, kind: "dots" },
    { at: 5.6, kind: "dashboard" },
    {
      at: 11.1,
      kind: "reply",
      gap: 24.3,
      text: "One thing stands out: East Bay churn rose from 2.6% to 3.4% after our shipping change. Want a closer look?",
    },
    { at: 11.1, until: 12.7, kind: "choices" },
    { at: 12.7, kind: "user", gap: 24.3, text: "Yes" },
    { at: 13.6, until: 15, kind: "dots", gap: 24.3 },
    {
      at: 15,
      kind: "reply",
      gap: 24.3,
      text: "Most cancellations mention shipping. Free shipping above $40 could keep 7 in 10. Try it for two weeks?",
    },
    { at: 16.5, kind: "user", gap: 24.3, text: "Set it up." },
  ],
};

export const drafts: Record<Thread, [number, number, string][]> = {
  brief: [],
  opening: [],
  meeting: [
    [4.8, 5.4, "Get them."],
    [12.6, 13.3, "Slide 6 feels busy."],
    [16.5, 17.4, send],
  ],
  pulse: [
    [0.35, 1.6, ask],
    [15.87, 16.5, "Set it up."],
  ],
};
export const touches: Record<Thread, [number, number, number][]> = {
  brief: [
    [1.6, 201, 638],
    [5.2, 136, 372],
  ],
  opening: [[4.1, 198, 559]],
  meeting: [
    [5.25, 360, 698],
    [13.14, 360, 698],
    [17.24, 360, 698],
    [22.65, 282, 610],
  ],
  pulse: [
    [1.41, 360, 698],
    [7.55, 178, 522],
    [10.32, 368, 43],
    [12.5, 54, 625],
    [16.35, 360, 698],
  ],
};
