export type Block =
  | { kind: "prompt" | "reply" | "code"; text: string }
  | { kind: "tool"; title: string; lines: string[] }
  | { kind: "edit"; path: string; added: number; removed: number }
  | { kind: "list"; items: string[] }
  | { kind: "review"; number: number; state: "CI" | "Merged" }
  | { kind: "preview" };

export type Group = "Pinned" | "Scheduled" | "Recents";
export type Session = {
  id: string;
  title: string;
  repo: string;
  group: Group;
  working?: boolean;
  unread?: boolean;
  blocks: Block[];
};

const prompt = (text: string): Block => ({ kind: "prompt", text });
const reply = (text: string): Block => ({ kind: "reply", text });
const tool = (title: string, ...lines: string[]): Block => ({ kind: "tool", title, lines });
const edit = (path: string, added: number, removed = 0): Block => ({ kind: "edit", path, added, removed });
const store = "acme-storefront", dashboard = "acme-dashboard";

export const sessions: Session[] = [
  { id: "appearance", title: "Add a dark mode toggle to settings", repo: dashboard, group: "Pinned", blocks: [
    prompt("Add a dark mode toggle to the settings page. Remember my choice next time I open the dashboard."),
    reply("The theme provider already wraps the app. I’ll connect it to a saved preference and use the system appearance on first launch."),
    tool("Read 4 files, searched the codebase", "Read ThemeProvider.tsx", "Read settings.tsx", "Read tokens.css", "Read App.tsx"),
    edit("src/theme/ThemeProvider.tsx", 18, 2), edit("src/routes/settings.tsx", 21), edit("src/theme/tokens.css", 24),
    tool("Ran 2 commands", "Checked the types", "Ran the component tests"), reply("Appearance now offers system, light, and dark. Reloading preserves the selected theme."), { kind: "review", number: 112, state: "CI" },
  ] },
  { id: "weekly", title: "Weekly dependency audit", repo: dashboard, group: "Scheduled", blocks: [
    prompt("Run this week’s dependency check. Separate routine patch updates from anything that needs a migration."),
    tool("Ran 3 commands", "Checked the lockfile", "Listed outdated packages", "Read the release notes"),
    reply("Two development packages have patch updates. The lint plugin update changes a rule and belongs in its own review."),
    { kind: "list", items: ["Build tools: updated", "CSS processing: updated", "Lint rules: held for review"] },
    reply("The build and tests pass with the two patch updates."), { kind: "review", number: 118, state: "Merged" },
  ] },
  { id: "checkout", title: "Fix the double-charge bug in checkout", repo: store, group: "Recents", working: true, blocks: [
    prompt("We're seeing duplicate charges when customers double-click the pay button. Can you find and fix it?"),
    reply("I’m checking the checkout state and the payment client. A pending payment should keep one stable identifier until it completes."),
    tool("Read 3 files, searched the checkout flow", "Read CheckoutForm.tsx", "Read charges.ts", "Reviewed the checkout state transitions"),
    tool("Ran agent · Check payment state transitions", "Reviewed pending, completed, and canceled checkout states"),
    reply("The payment identifier now belongs to the checkout session. The form also stays disabled while a payment is pending."), edit("src/payments/charges.ts", 9, 3),
  ] },
  { id: "payments", title: "Write tests for the payments module", repo: store, group: "Recents", working: true, blocks: [
    prompt("Write tests for the payments module — especially refunds and partial captures. Coverage there is basically zero."),
    tool("Read the payments module", "Read charges.ts", "Read refunds.ts", "Read captures.ts", "Searched existing test helpers"),
    reply("The module has clear seams — gateway client is injected, so everything can run against a fake. Plan: unit tests for charge/refund/capture state transitions, then a couple of integration-style tests for the webhook reconciliation path."),
    edit("src/payments/__tests__/refunds.test.ts", 84), edit("src/payments/__tests__/captures.test.ts", 61),
    tool("Ran 2 commands", "Ran the payments test suite", "Checked coverage for src/payments"),
    reply("Refunds are covered including the over-refund guard. Writing the partial-capture cases now — the rounding behavior on split captures needs its own set."),
  ] },
  { id: "overview", title: "Explain what this repo does", repo: store, group: "Recents", blocks: [
    prompt("I’m new to this codebase. Can you explain how it’s put together?"),
    tool("Read 6 files, mapped the workspace", "Read package.json", "Read README.md", "Listed apps/ and packages/", "Read apps/web/routes.ts"),
    reply("One storefront uses three shared packages. Start in the web app and follow the imports into the package that owns each part of checkout."),
    { kind: "list", items: ["apps/web: routes, product pages, and checkout", "packages/payments: charges, captures, and refunds", "packages/catalog: products and inventory", "packages/ui: shared components"] },
    reply("For a first change, open the route and its neighboring test. Both show which pieces are shared."),
  ] },
  { id: "layout", title: "Layout's broken on mobile", repo: dashboard, group: "Recents", blocks: [
    prompt("Layout's broken on mobile — the sidebar overlaps the content below about 400px wide."),
    tool("Read 2 files, searched the layout styles", "Read AppLayout.tsx", "Read layout.css", "Checked the small-screen breakpoint"),
    reply("The desktop rail has a fixed width. On narrow screens it should open over the page instead of taking space from the content."),
    edit("src/layout/AppLayout.tsx", 14, 6), edit("src/layout/layout.css", 22, 9), tool("Ran 1 command", "Checked the layout at 360px and 768px"),
    reply("The mobile navigation now opens as a drawer. The page stays readable when it closes."), { kind: "review", number: 109, state: "Merged" },
  ] },
  { id: "ci", title: "Debug flaky CI tests", repo: store, group: "Recents", unread: true, blocks: [
    prompt("Debug the flaky CI tests. The checkout suite does not fail consistently."),
    tool("Ran 3 commands", "Read recent CI results", "Grouped failures by test", "Ran the checkout tests"),
    reply("The coupon test waits for a timer rather than the total shown to the shopper. I’ll make the assertion wait for the rendered value."),
    { kind: "code", text: 'await expect(orderTotal).toHaveText("$24.00");' }, edit("e2e/checkout/coupons.spec.ts", 5, 4),
    reply("The updated assertion passed in each repeat of the checkout suite."), { kind: "review", number: 214, state: "CI" },
  ] },
];
