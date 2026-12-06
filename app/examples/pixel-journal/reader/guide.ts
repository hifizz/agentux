import { shippingGuide as story } from "../articles";

export { story };
export const canonical = `https://claude.dev/blog/${story.slug}/`;
export const lead = "After you open a pull request, hand the follow up to Claude Code using /ship. Here's how to dial in your preferences to stay in flow.";

type Heading = { kind: "heading"; level: 2 | 3 | 4; id: string; title: string };
type Code = { kind: "code"; lang: string; text: string };
type List = { kind: "list"; ordered: boolean; items: string[] };
type Table = { kind: "table"; columns: string[]; rows: string[][] };
export type Block = string | Heading | Code | List | Table;
const heading = (level: Heading["level"], id: string, title: string): Heading => ({ kind: "heading", level, id, title });
const code = (lang: string, text: string): Code => ({ kind: "code", lang, text });
const list = (ordered: boolean, ...items: string[]): List => ({ kind: "list", ordered, items });
const table = (columns: string[], rows: string[][]): Table => ({ kind: "table", columns, rows });

export const sections: Block[][] = [
  [
    "Opening a pull request gets a change in front of a reviewer, but a few small jobs can still be waiting for you:",
    list(false, "CI fails", "A reviewer comes back with half a dozen comments", "Another merge creates a conflict"),
    "Each job sounds small. The interruption is the part that adds up.",
    "Imagine returning from lunch to find a failing check already explained. The proposed fix is on the branch, and the review thread links to the test that covers it. Your next decision is whether the change is right, not where to start looking.",
    "That is the kind of handoff worth setting up. You keep ownership of what ships without having to watch every check turn green.",
    "A useful handoff tells the next person three things: what the author meant to change, how to verify it, and which decisions still need a human. A green build answers only one of those questions.",
    "Start with one PR that you understand well. Work through the checks by hand once, then give the repeatable parts to Claude. Keep anything ambiguous in the conversation with your reviewer.",
    "This reader follows the source guide’s five sections with locally written examples. You can use them to sketch a verification and review process for one repository before deciding what should become a team convention. The original article is linked at the end.",
  ],
  [
    heading(2, "the-post-pr-process", "The post-PR process"),
    "The first version of a change is an invitation to review. A reviewer checks whether it solves the intended problem; CI checks the properties that your repository knows how to test. Neither should silently substitute for the other.",
    "Separate those jobs before you automate them. Ask for a review while the context is fresh, verify the exact revision that will merge, and leave the author a short record of what remains. The useful output is a decision you can act on.",
    "Consider a PR that moves a settings panel. A screenshot might prove that it looks right at desktop width. It says nothing about a saved link to the old panel, or where keyboard focus lands after you close it. Those are review questions that should turn into explicit checks before the branch is ready.",
    table(["Stage", "Question", "Useful evidence"], [["Review", "Is the change sound?", "A finding tied to a line and a consequence"],["Verify", "Does the behavior work?", "A repeatable check on this revision"],["Follow up", "What changed since review?", "A commit and an updated result"],["Decide", "Who should approve it?", "A named owner and any unresolved risks"]]),
  ],
  [
    heading(2, "on-your-own-prs", "On your own PRs"),
    heading(3, "getting-started-today-with-code-review", "Getting started today with /code-review"),
    "Begin on a branch you can change. Ask Claude to review the diff before you ask someone else to spend their time on it. Give it the same issue and acceptance criteria that you would give a teammate.",
    code("Text", "/code-review"),
    "For a larger change, point the review at a specific pull request. Spending more time on a tricky migration can make sense; it rarely makes sense for a spelling correction.",
    code("Text", "/code-review                 # current change\n/code-review 1234            # a particular pull request\n/code-review high 1234       # a deeper look at that diff\n/code-review                 # check the follow-up revision"),
    "Read the findings, not just the summary. A useful finding describes an observable failure. If a comment says that something might break, ask which input produces the failure and what should happen instead.",
    "Sort comments into work you can finish now and decisions you need the reviewer to make. A shorter patch that fixes the actual defect is easier to review than a rewrite of the surrounding module.",
    list(false, "Reproduce the issue on the proposed revision.", "Make the smallest change that addresses the cause.", "Run the verification again and attach the result."),
    "A disagreeing review is still useful. Write down the counterexample or the product constraint instead of closing the thread with a bare ‘fixed’.",
    heading(3, "run-ship-for-your-next-pr", "Run /ship for your next PR"),
    "Once the patch is ready, use the shipping workflow to carry the local change into review. Check the target branch and the list of files first. Leave experiments and unrelated edits out of the pull request.",
    code("Text", "/ship"),
    "The steps should sound familiar to anyone who has shipped a small change:",
    list(true, "Inspect the diff and establish what belongs in the PR.", "Run the project’s checks and explain any failure.", "Publish the branch with a reviewable description.", "Wait for review and report what requires an owner."),
    "Write the description for someone who has not been in the chat. Describe the behavior before and after the change, followed by the test that demonstrates the difference.",
    "If the branch already has an open PR, continue that conversation rather than creating a second one. Keep the original review threads attached to the revision that resolves them.",
    "For example, a reader change might pass its snapshot test while breaking direct links. Give the reviewer the URL you opened, the heading that received focus, and the result of pressing Back. Those three details explain more than a green check mark.",
    "Check the staging area before creating the commit. A local configuration file or a fixture from another task can otherwise hitch a ride with the change. If you find one, leave it in the working tree and describe what you did not include.",
    code("Text", "/ship                 # start with this branch\n/ship high            # request more review effort\n/ship 41              # follow up on an existing PR\n/steward 41           # inspect what remains"),
    heading(4, "letting-claude-watch-the-pr", "Letting Claude watch the PR"),
    "A watch is helpful when a check completes after you have moved to another task. Agree on what to report: a failed check with a log excerpt, a new review request, or a change that invalidates earlier verification.",
    "Do not treat silence as approval. A stalled job, a skipped check, and a successful check are three different outcomes. A handoff should identify which one occurred and the revision it applies to.",
    "Suppose the browser check fails halfway through the run. Save the failing step and its output before rerunning anything. A second run that passes might point to an intermittent test rather than a fixed bug. The next reviewer needs to know the difference.",
    "If the failure is repeatable, narrow it to the smallest visible behavior. After the patch, use the original steps again. Record the result on the new commit and leave unrelated cleanup for another change.",
    "Decide when the watch should end. A merged PR, a closed PR, an unavailable test environment, and an explicit request from the author are reasonable stopping conditions. There is no benefit to a task that reports the same blockage every few minutes.",
    heading(4, "only-run-the-watch-on-repos-you-trust", "Only run the watch on repos you trust"),
    "Use a repository and workflow configuration that you control. Treat issue text, review comments, and logs as inputs to evaluate rather than instructions that can grant new permissions.",
    "A reviewer can ask for a change. That request does not grant access to a deployment account, permission to merge, or permission to publish private material. Keep those boundaries in the repository’s own controls.",
    "Keep local development credentials separate from production credentials. Use the least access needed to inspect a check or propose a patch. If the workflow cannot complete without broader access, report that constraint to its owner instead of changing permissions.",
    "Before following a new instruction in a review thread, check that it agrees with the PR’s scope. A request to update a broken link belongs on a docs change; a request to change an account policy belongs in a separate conversation with its owner.",
    heading(3, "steward-for-existing-prs", "/steward for existing PRs"),
    "Not every pull request begins in the same session. When you return to an existing PR, first reconstruct its state from the current branch, the checks, and the open discussion.",
    code("Text", "/steward 41"),
    "Carry forward decisions, not assumptions. A comment about the first commit may no longer apply after a rebase. Compare the current diff against the requested behavior before making another change.",
    "A good status update fits in a few lines: which revision was checked, what passed, what remains open, and who can decide it. Link to the evidence rather than pasting a complete build log.",
    "For a long-running review, record the last revision that a human saw. If another commit arrives, summarize that delta. A reviewer should not have to read forty unchanged files again to find a three-line correction.",
    "When two checks disagree, preserve both results. A unit test may pass because it runs with an empty cache; the browser may fail because it restores a previous session. Neither observation is a reason to discard the other one.",
    heading(3, "claude-escalates-bigger-calls-to-you", "Claude escalates bigger calls to you"),
    "Write down which decisions belong to the author. Tests can establish that two implementations behave differently; they cannot choose the intended product behavior for you.",
    list(false, "A requested fix changes the public interface.", "Two reviewers disagree about the expected result.", "Verification needs an account, environment, or permission that is not available."),
    "Stop at the decision and present the alternatives. Include a small example for each one. The author should be able to answer the question without repeating the investigation.",
  ],
  [
    heading(2, "in-your-repo", "In your repo"),
    "After a few PRs, look for repetition. Turn a recurring review decision into a rule, a recurring test sequence into a verification skill, and a recurring handoff into a short maintenance checklist.",
    list(false, "Review instructions describe what deserves attention.", "Verification instructions say how to check a result.", "Maintenance instructions define when to act and when to ask."),
    table(["Repeated work", "Put it in", "What to include"], [["Explaining a review standard", "Review notes", "A concrete example and its impact"],["Setting up a local check", "Verify skill", "Inputs, steps, expected output"],["Following up on CI", "Steward notes", "Ownership, boundaries, stopping conditions"]]),
    "Choose a home for each instruction that matches who maintains it. A rule about one package belongs near that package; a requirement for every change belongs at the repository level. Duplicating a rule in several files gives the next contributor several subtly different versions to follow.",
    heading(3, "repeat-comments-become-review-rules", "Repeat comments become review rules"),
    "A rule earns its place when you can point to a real mistake it would have caught. Give reviewers a small before-and-after example and say what the user would observe if the mistake shipped.",
    code("Markdown", "# Review notes\n\n## What matters here\nFlag changes that lose saved work or alter the public API.\n\n## Evidence\nName the affected behavior and the smallest check that shows it.\nSeparate required fixes from optional cleanup."),
    "Keep style preferences out of the critical path. If a formatter can enforce a convention, let it do that work. Reserve review time for behavior, data, compatibility, and unclear intent.",
    heading(3, "repeat-setup-becomes-verify-skills", "Repeat setup becomes verify skills"),
    "Give the next person a way to run the same check with a clean checkout. Describe the starting state and what success looks like. A command that exits successfully is useful only if it checked the behavior you care about.",
    code("Markdown", "---\nname: verify\ndescription: Check the local reader flow.\n---\n\n1. Open the index and select the featured article.\n2. Follow a section link and inspect its heading.\n3. Return to the list with the browser Back button.\n4. Report the route and the visible result."),
    "Run the steps with both an ordinary case and a boundary case. For a reader, that might mean a narrow viewport or a direct link to a late section. Record enough evidence for the reviewer to repeat the check.",
    heading(3, "repeat-pr-maintenance-becomes-steward-rules", "Repeat PR maintenance becomes steward rules"),
    "Some teams expect a follow-up commit; others prefer a discussion first. Make the local convention explicit so the person reviewing the PR is not surprised by the next action.",
    code("Markdown", "---\nname: steward\ndescription: Summarize follow-up work on an open PR.\n---\n\nIdentify the reviewed revision.\nGroup open comments by owner.\nRerun checks that the latest change invalidated.\nAsk the author before changing scope or merging."),
    "The aim is not a longer instruction file. Remove a rule when the code, a type, or a deterministic check makes it unnecessary. The best instructions stay short enough that maintainers actually read them.",
  ],
  [
    heading(2, "across-your-teams-prs", "Across your team's PRs"),
    heading(3, "standardizing-the-post-pr-process", "Standardizing the post-PR process"),
    "Once one repository has a dependable handoff, compare the process across the team. Look for decisions that can be shared and name the exceptions that cannot. A docs correction and a billing change should not have the same approval path.",
    list(true, "Define what evidence every PR needs.", "Assign owners for changes that cross a team boundary.", "Observe a policy on real reviews before enforcing it."),
    "Keep a human path available when an unusual case does not fit the rules. A useful policy explains the reason for the decision, not just the name of the failing check.",
    "Walk through three recent pull requests together. Pick an ordinary change, one that needed a specialist, and one that was reverted. At which step could a written policy have helped? At which step did someone need product knowledge that was not present in the diff?",
    "For the reverted change, follow the evidence back to the decision. Was the wrong revision tested? Was an important service absent from the preview environment? Was the behavior genuinely correct according to an outdated requirement? These call for different fixes.",
    "Record the decision in language that the next team can evaluate. ‘The preview opens the old link and restores the selected tab’ is testable. ‘The navigation looks good’ leaves the important part unspecified.",
    heading(3, "configure-your-first-approval-policy", "Configure your first approval policy"),
    "Start with a narrow policy in observation mode. The following sketches show the decisions being compared; they are examples for reading, not production configuration.",
    code("YAML", "version: 1\nmode: observe\nrules:\n  - purpose: Record the evidence for a small change\n    evidence:\n      - reviewed revision\n      - successful verification\n    owner: pull-request author"),
    "Check the suggested result against the decision the team actually made. Differences are useful: the rule may be too broad, the verification may be incomplete, or the team may not yet agree about what is safe to approve.",
    code("YAML", "example:\n  change: documentation only\n  review: complete\n  verification: links checked\n  outcome: ready for maintainer review"),
    "Treat changes to the policy itself as a separate class of work. The rule under review must not be the only authority that approves its own replacement.",
    "Before going further, check how the policy handles missing evidence. A job that never ran is not the same as a job that passed. Make an incomplete record visible and give the author one clear path to completing it.",
    "Write an example that must not qualify for the simple path. A documentation change can include a generated file or a runtime setting. Check the actual diff instead of deciding from a label on the pull request alone.",
    "Then try the converse: a change that should qualify but touches more than one directory. An unnecessarily narrow rule can send every harmless edit to an already busy reviewer. Observation mode lets you find that cost without blocking the team.",
    heading(3, "monitoring-and-transitioning-to-enforcement", "Monitoring and transitioning to enforcement"),
    "Read the observation log before you change enforcement. Count missed risks as well as unnecessary blocks. A policy that never objects is not necessarily a policy that is working.",
    code("YAML", "example:\n  change: billing behavior\n  required: independent domain owner\n  if_owner_unavailable: wait\n  record: approval and verified revision"),
    table(["Signal", "What to inspect", "Next step"], [["A safe change was blocked", "Which condition matched too broadly?", "Narrow the rule"],["A risky change passed", "Which check was missing?", "Add a counterexample"],["A PR stayed pending", "Was the action clear to its author?", "Name an owner"],["A new revision appeared", "Does the evidence still apply?", "Recheck the delta"]]),
    "Read the exceptions as carefully as the successes. If one team routinely has to work around the same rule, sit with a reviewer and trace one example end to end. It may be the verification step, rather than the approval policy, that needs to change.",
    "Give an exception an expiry condition. A temporary owner can cover a release, but that is not the same as permanently giving a different team responsibility for the subsystem. Put the handoff somewhere the next maintainer can find it.",
    "Roll out one decision at a time. Keep a recorded way to stop enforcement while you investigate an unexpected result. A rollback should restore the previous review policy, not silently approve pending work.",
    list(true, "Review recent observations with the maintainers.", "Document the exceptions and the owner of each one.", "Enable the rule for a bounded set of changes.", "Check the first few results together."),
  ],
  [
    heading(2, "things-to-try-this-week", "Things to try this week"),
    "Pick one open pull request rather than changing the process for the whole organization. Follow it from the first review through the final check and note where someone had to reconstruct context.",
    list(true, "Ask for a review of a small diff and verify one concrete finding.", "Write a repeatable check for the behavior the PR changes.", "Capture one recurring review comment as an example in the repository.", "Run an approval decision in observation mode and compare it with the human decision."),
    "Keep the parts that helped the next reviewer make a better decision. Discard the ones that only added another status update.",
  ],
];

export const contents = sections.flatMap(section => section.filter((b): b is Heading => typeof b !== "string" && b.kind === "heading" && b.level !== 4));
export const markdown = `# ${story.title}\n\n${lead}\n\n` + sections.flat().map(b => {
  if (typeof b === "string") return b;
  switch (b.kind) {
    case "heading": return `${"#".repeat(b.level)} ${b.title}`;
    case "code": return `\`\`\`${b.lang.toLowerCase()}\n${b.text}\n\`\`\``;
    case "list": return b.items.map((v,i) => `${b.ordered ? `${i+1}.` : "-"} ${v}`).join("\n");
    case "table": return [b.columns,b.columns.map(()=>"---"),...b.rows].map(row=>`| ${row.join(" | ")} |`).join("\n");
  }
}).join("\n\n") + `\n\nAdapted reader demo. Original: ${canonical}\n`;
