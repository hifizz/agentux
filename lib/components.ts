import type { ReactNode } from "react";
import { HandoffRelayPreview } from "@/components/gallery/HandoffRelayPreview";
import { ActivityPreview, ApprovalsPreview, AskPreview, MessagePreview, ReasoningPreview, SuggestionsPreview, ThinkingPreview, ToolStepsPreview } from "@/components/gallery/ChatPreviews";
import { DocumentMarkdownPreview } from "@/components/gallery/DocumentMarkdownPreview";
import { ArticleListPreview } from "@/components/gallery/ArticleListPreview";
import { ContextWindowPreview } from "@/components/gallery/ContextWindowPreview";
import { AgentCheckpointsPreview } from "@/components/gallery/AgentCheckpointsPreview";
import { AgentTrailPreview } from "@/components/gallery/AgentTrailPreview";
import { CommandMenuPreview } from "@/components/gallery/CommandMenuPreview";
import { DelegateBoardPreview } from "@/components/gallery/DelegateBoardPreview";
import { IntegrationBeamPreview } from "@/components/gallery/IntegrationBeamPreview";
import { ModelMenuPreview } from "@/components/gallery/ModelMenuPreview";
import { FileLibraryPreview } from "@/components/gallery/FileLibraryPreview";
import { PromptHistoryPreview } from "@/components/gallery/PromptHistoryPreview";
import { RunningNowPreview } from "@/components/gallery/RunningNowPreview";
import { ThinkingStatePreview } from "@/components/gallery/ThinkingStatePreview";
import ComposerPreview from "@/components/gallery/ComposerPreview";
import ComposerLinePreview from "@/components/gallery/ComposerLinePreview";
import ChatComposer from "@/components/ChatComposer";
import { ActionsPreview, AgentMessagePreview, MarkdownPreview, PlanPreview, SearchPreview, ShadowExpandPreview, ShadowScrollPreview, ShimmerTextPreview, StreamingPreview, SwarmPreview, ThinkingBlockPreview, ToolOutputPreview, WorkLogPreview } from "@/components/gallery/MessagePreviews";
import { BottomTrayPreview, ContextPreview, DirectoryPreview, EffortPreview, ModelPreview, PermissionPreview, PromptInputPreview, QueueSteerPreview, RepoPreview, StatesPreview, TopTrayPreview, UpgradeGatePreview } from "@/components/gallery/ComposerPartPreviews";

export type ExampleProp = {
  name: string;
  type: string;
  description: string;
  required?: boolean;
};

export type ExamplePart = {
  name: string;
  file: string;
  description: string;
};

export type Example = {
  name: string;
  href: string;
  category: string;
  description: string;
  preview?: () => ReactNode;
  interaction?: string;
  parts?: ExamplePart[];
  props?: ExampleProp[];
  source?: string;
};

export const promptComposer = {
  name: "Prompt Composer",
  href: "/examples/prompt-composer/",
  category: "Composer · Chat",
  description: "One composer built from small parts: input, model, effort, permission, context, top tray and bottom tray.",
  preview: ComposerPreview,
  interaction:
    "Type and press Enter to send, Shift + Enter for a new line. While the agent writes, Enter steers the message into the current run and Command + Enter adds it to the queue strip. With an empty input the send button becomes Stop. Click it to see a spinner until the run has stopped.",
  parts: [
    { name: "PromptComposer", file: "composer/prompt-composer.tsx", description: "Assembles the parts. Holds text, attachments, busy mode and errors, and builds one submission." },
    { name: "PromptInput", file: "composer/parts/prompt-input.tsx", description: "Card frame, auto-growing textarea, the Enter rule and header, start and end slots." },
    { name: "SendButton", file: "composer/parts/send-button.tsx", description: "Send, steer or stop. Morphs between arrow, stop and spinner. A split menu adds Add to queue while a run is busy." },
    { name: "AttachButton · AttachmentChips", file: "composer/parts/attach-button.tsx", description: "Picks files and lists them above the input." },
    { name: "PermissionPicker", file: "composer/parts/permission-picker.tsx", description: "Ask, Edit, Auto or Bypass for tool calls." },
    { name: "ModelPicker · ModelDetail", file: "composer/parts/model-picker.tsx", description: "Searchable model list with context, price bar and a detail footer." },
    { name: "EffortPicker", file: "composer/parts/effort-picker.tsx", description: "Effort levels the chosen model supports. Hidden when there is only one." },
    { name: "ContextUsage", file: "composer/parts/context-usage.tsx", description: "Token ring that opens the context breakdown on hover." },
    { name: "TopTray", file: "composer/parts/strips/top-tray.tsx", description: "Shows the top strip by priority: queue, goal, changes, usage." },
    { name: "BottomTray", file: "composer/parts/bottom-tray.tsx", description: "Directory, repo and branch on the left, host and status on the right." },
    { name: "Base UI primitives", file: "components/ui/base/", description: "Popover, Menu, Combobox and Tooltip adapted from shadcn Base UI sources." },
  ],
  props: [
    { name: "placeholder", type: "string", description: "Hint shown in the empty input.", required: true },
    { name: "onSubmit", type: "(submission: Submission) => void | Promise<void>", description: "Called with text, attachments, model, permission and busy mode. A rejected promise keeps the input and shows the error.", required: true },
    { name: "value", type: "string", description: "Controlled text. Pair with onValueChange." },
    { name: "busy", type: "boolean", description: "The agent run is still going." },
    { name: "busyPolicy", type: '"block" | "queue" | "steerable"', description: "What Enter does while busy. Steerable steers on Enter and queues on Command + Enter. Defaults to block." },
    { name: "onStop", type: "() => void | Promise<void>", description: "Turns the send button into Stop when busy and empty. A returned promise keeps the button in its stopping state until it settles." },
    { name: "model", type: "ModelControl", description: "Catalog, selection and change handler. Shows the model and effort pickers." },
    { name: "permission", type: "PermissionControl", description: "Current mode, change handler and allowed modes." },
    { name: "attach", type: "AttachControl", description: "Shows the attach button. Accepts an accept filter." },
    { name: "strips", type: "Strip[]", description: "Queue, goal, changes or usage strips above the card." },
    { name: "context", type: "ContextControl", description: "Window size and token segments. Shows the token ring and breakdown." },
    { name: "tray", type: "TrayControl", description: "Directory, repo, branch and host pickers below the card." },
    { name: "density", type: '"regular" | "compact"', description: "Compact fits side panels." },
  ],
  source: "Ported from the agent-builder prompt composer.",
} satisfies Example;

export const promptComposerLine = {
  name: "Prompt Composer Line",
  href: "/examples/prompt-composer-line/",
  category: "Composer · Chat",
  description: "A single-line composer with a plus menu, dictation with a live timer, and a voice mode bar.",
  preview: ComposerLinePreview,
  interaction:
    "Type and press Enter to send. The plus button opens Attach files and Teach a task. The mic starts dictation, or hold Cmd + D: the input shows Listening with a timer and transcribed text lands in the field. Stop keeps the text, the arrow sends it. The waveform button opens the voice bar, where chat returns to text and the red button ends the call.",
  parts: [
    { name: "PromptComposerLine", file: "_prompt-composer-line/prompt-composer-line.tsx", description: "The pill bar. Owns the text, the menu, the dictation shortcut and the switch to voice mode." },
    { name: "PlusMenu", file: "_prompt-composer-line/plus-menu.tsx", description: "Attach files and Teach a task. Arrow keys move, Escape returns focus to the plus button." },
    { name: "VoiceBar", file: "_prompt-composer-line/voice-bar.tsx", description: "Voice mode: orange blob, level trail, settings, back to text, mute and end." },
    { name: "useDictation", file: "_prompt-composer-line/use-dictation.ts", description: "Listening state, the elapsed timer and the start and stop of a transcript source." },
    { name: "prompt-composer-line.css", file: "_prompt-composer-line/prompt-composer-line.css", description: "Every color and size as tokens on .pl, with a dark theme and reduced-motion handling." },
  ],
  props: [
    { name: "placeholder", type: "string", description: "Hint in the empty input. Defaults to Message." },
    { name: "onSend", type: "(text: string) => void", description: "Called with the trimmed text. The input clears afterwards." },
    { name: "onAttach", type: "(files: File[]) => void", description: "Called with the files picked from Attach files." },
    { name: "onTeach", type: "() => void", description: "Called when Teach a task is chosen." },
    { name: "onVoiceChange", type: "(active: boolean) => void", description: "Called when voice mode opens or closes." },
    { name: "transcribe", type: "(emit: (text: string) => void) => () => void", description: "Starts a transcript source and returns its stop function. Each emitted chunk is appended to the input while listening." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from reference screenshots. Colors and sizes are sampled from them.",
} satisfies Example;

const COMPOSER = "Ported from the agent-builder prompt composer, popups rebuilt on Base UI.";
const PI = "Ported from the agent-builder Pi chat components.";
const CONVERSATION = "Ported from the agent-builder conversation module.";
const MESSAGE = "Generalized from the agent-builder message renderer. No Pi types, plain props in and out.";

export const chatComposer = {
  name: "Chat Composer",
  href: "/examples/chat-composer/",
  category: "Chat · Composer",
  description: "A tabbed chat panel with scripted agent replies that reveal in sequence after the user sends, and a prompt field.",
  preview: ChatComposer,
  interaction:
    "Type a prompt and press Enter or the send button. Your message appears, then two replies reveal one after another. Tabs switch the context chip. The first reply is pre-filled so the card is never empty.",
  parts: [
    { name: "ChatComposer", file: "components/ChatComposer.tsx", description: "Header tabs and actions, the conversation region, and the composer. Owns the send phases and the reply timing." },
    { name: "chat-composer tokens", file: "app/globals.css", description: "Scoped color and shadow tokens on .chat-composer, with the fade-up keyframes and reduced-motion handling." },
  ],
  props: [
    { name: "messages", type: "ChatMessage[]", description: "Scripted replies revealed in order after the user sends. Each has label, sub, time and body." },
    { name: "suggestions", type: "string[]", description: "Header tabs. The first one starts selected." },
    { name: "labels", type: "Partial<ChatComposerLabels>", description: "initialPrompt fills the first bubble; placeholder fills the input." },
    { name: "onSend", type: "(text: string) => void", description: "Called with the trimmed prompt when the user sends." },
  ],
  source: "Recreated from the Chat panel on beautifului.dev. Colors, shadows and timing are the reference values.",
} satisfies Example;

export const chatMessage = {
  name: "Message",
  href: "/examples/chat-message/",
  category: "Chat · Message",
  description: "A user bubble and an assistant reply that renders reasoning, tool calls and Markdown in the order the model wrote them.",
  preview: MessagePreview,
  interaction:
    "Replay streams one turn. The answer fades in as Markdown with a copy button on code. When the turn ends a footer shows copy, feedback, model, tokens and time. Stop ends the turn early and shows a notice.",
  parts: [
    { name: "UserMessage", file: "_pi-ui/messages/user-message.tsx", description: "Right-aligned bubble for text and image attachments. Long text is clamped." },
    { name: "AssistantMessage", file: "_pi-ui/messages/assistant-message.tsx", description: "Walks the content blocks in order and groups neighbouring tool calls into one list." },
    { name: "TextBlock", file: "_pi-ui/blocks/text-block.tsx", description: "Streaming Markdown. Raw HTML and remote images are dropped." },
    { name: "ThinkingBlock", file: "_pi-ui/blocks/thinking-block.tsx", description: "The reasoning row, see the Reasoning example." },
    { name: "ToolStepList", file: "_pi-ui/blocks/tool-steps.tsx", description: "The tool rows, see the Tool Steps example." },
    { name: "MessageActions", file: "_pi-ui/messages/message-actions.tsx", description: "Copy, good response and bad response." },
    { name: "ai-message-bubble.css", file: "_pi-ui/ai-message-bubble.css", description: "Every color, size and gap of a reply as tokens on one class." },
  ],
  props: [
    { name: "message", type: "AssistantMessage", description: "Content blocks, stop reason, model, usage and duration.", required: true },
    { name: "index", type: "TranscriptIndex", description: "Tool results and live slots keyed by tool call id.", required: true },
    { name: "streaming", type: "boolean", description: "True for the partial message that is still being written.", required: true },
  ],
  source: PI,
} satisfies Example;

export const reasoning = {
  name: "Reasoning",
  href: "/examples/reasoning/",
  category: "Chat · Message",
  description: "A reasoning row that stays open while the model thinks, then reports the time and folds away.",
  preview: ReasoningPreview,
  interaction: "While streaming the row shimmers and the text is open. When it ends the row reads Thought for N seconds and closes after one second. Click the row to open or close it.",
  parts: [
    { name: "ThinkingBlock", file: "_pi-ui/blocks/thinking-block.tsx", description: "Row, timer, auto close and the redacted fallback." },
    { name: "BubbleCollapse", file: "_pi-ui/blocks/bubble-collapse.tsx", description: "Height animation shared with tool rows. Instant with reduced motion." },
    { name: "PiMarkdown", file: "_pi-ui/markdown.tsx", description: "Renders the reasoning text with the quieter thinking tokens." },
  ],
  props: [
    { name: "block", type: "ThinkingContent", description: "The thinking text. redacted shows a one-line notice instead.", required: true },
    { name: "streaming", type: "boolean", description: "True while this block is the one being written.", required: true },
  ],
  source: PI,
} satisfies Example;

export const toolSteps = {
  name: "Tool Steps",
  href: "/examples/tool-steps/",
  category: "Chat · Tools",
  description: "One row per tool call: category icon, verb, target and status, with details that open in place.",
  preview: ToolStepsPreview,
  interaction:
    "Rows appear as the agent calls tools. A running row shimmers and its verb changes tense when it ends. Click a row for arguments, output, diagnostics and the raw JSON. A row that needs you reads Waiting for you.",
  parts: [
    { name: "ToolStepList", file: "_pi-ui/blocks/tool-steps.tsx", description: "The list, the row shell, status rules and the generic detail view." },
    { name: "Tool renderers", file: "_pi-ui/tools/index.ts", description: "read, write, edit, bash, code mode, MCP, agent and ask. Each returns a category, verbs, a summary and a body." },
    { name: "CodeLines · FilePath", file: "_pi-ui/tools/code-lines.tsx", description: "Numbered code with light highlighting, and a path with the folder dimmed." },
    { name: "DiffView · DiffStat", file: "_shared/ui/diff-view.tsx", description: "Patch lines and the added and removed counts." },
    { name: "RawToggle", file: "_pi-ui/raw-inspector.tsx", description: "Shows and copies the untouched arguments, slot and result." },
    { name: "Contexts", file: "_pi-ui/renderers.ts", description: "Renderers, which rows are open, and which calls wait for the user." },
  ],
  props: [
    { name: "tools", type: "ToolView[]", description: "Call id, name, arguments, live slot and result of each call.", required: true },
    { name: "streaming", type: "boolean", description: "Fades new rows in while the message is being written.", required: true },
    { name: "RenderersContext", type: "{ tools?: ToolRenderer[] }", description: "First renderer that returns a presentation wins. Unknown tools use the generic row." },
    { name: "ToolOpenContext", type: "{ isOpen, toggle }", description: "Open state by call id, kept outside so it survives a remount." },
  ],
  source: PI,
} satisfies Example;

export const approvals = {
  name: "Approvals",
  href: "/examples/approvals/",
  category: "Chat · Human in the loop",
  description: "Cards above the composer for tool calls that need permission and for questions the model asks.",
  preview: ApprovalsPreview,
  interaction:
    "Allow, Deny or Always allow a tool. Each card previews what will run: the command, the new file or the diff. A question shows its options as buttons, or a text field when there are none. Buttons lock while the reply is sent.",
  parts: [
    { name: "InteractionStack", file: "_pi-ui/interactions.tsx", description: "Lists pending requests and tags the ones raised by a sub agent." },
    { name: "ApprovalCard", file: "_pi-ui/interactions.tsx", description: "Preview plus Allow, Deny and Always allow." },
    { name: "ApprovalPreview", file: "_pi-ui/interactions.tsx", description: "Command for bash, content for write, diff for edit, JSON for anything else." },
    { name: "QuestionCard", file: "_pi-ui/interactions.tsx", description: "Option buttons or a free text answer. Enter sends." },
  ],
  props: [
    { name: "interactions", type: "PiInteraction[]", description: "Pending approval and question requests.", required: true },
    { name: "respond", type: "(id: string, answer: PiAnswer) => Promise<void>", description: "Sends the reply. A rejected promise shows the error on the card.", required: true },
    { name: "whoOf", type: "(conversationId: number) => string | undefined", description: "Name of the sub agent that asked, if any.", required: true },
  ],
  source: PI,
} satisfies Example;

export const askQuestion = {
  name: "Ask Question",
  href: "/examples/ask-question/",
  category: "Chat · Human in the loop",
  description: "A card that asks several multiple-choice questions one at a time and folds into a summary.",
  preview: AskPreview,
  interaction:
    "Pick an option or type your own in the last row, then Continue. The arrows move between questions and the counter rolls. After the last answer the card becomes a short summary. Skip leaves every question unanswered.",
  parts: [
    { name: "AskBeat", file: "_conversation/beats/ask-beat.tsx", description: "Holds the current question and the choices, and swaps the card for the summary." },
    { name: "AskQuestion", file: "_conversation/beats/ask-question.tsx", description: "Option rows and the free text row for one question." },
    { name: "ChoiceBadge", file: "_conversation/beats/choice-badge.tsx", description: "The letter badge in front of each option." },
    { name: "AskAnswered", file: "_conversation/beats/ask-answered.tsx", description: "The folded summary of what was chosen." },
    { name: "Roll · AutoHeight", file: "_shared/ui/roll.tsx", description: "Rolling text for the question and counter, and a height that follows the content." },
  ],
  props: [
    { name: "questions", type: "Question[]", description: "Each has an id, the question and its options. other: false removes the free text row.", required: true },
    { name: "answer", type: "AskAnswer | undefined", description: "Undefined shows the card, a value shows the summary.", required: true },
    { name: "locked", type: "boolean", description: "Disables every control.", required: true },
    { name: "onAnswer", type: "(answer: AskAnswer) => void", description: "Called with the choices, or with skipped.", required: true },
  ],
  source: CONVERSATION,
} satisfies Example;

export const activityCards = {
  name: "Activity Cards",
  href: "/examples/activity-cards/",
  category: "Chat · Tools",
  description: "Cards for what a coding agent did: tools read, files edited, a command run and a pull request opened.",
  preview: ActivityPreview,
  interaction: "Steps tick off one by one. Click a file, the terminal card or the pull request to ask the host page to open the matching panel. This demo prints the target in the toolbar.",
  parts: [
    { name: "StepsBeat", file: "_conversation/beats/steps-beat.tsx", description: "Read tools group with a spinner that settles into a tick." },
    { name: "EditsBeat", file: "_conversation/beats/edits-beat.tsx", description: "Edited files with added and removed line counts." },
    { name: "RunBeat", file: "_conversation/beats/run-beat.tsx", description: "Command, running state, result tag and the last lines of output." },
    { name: "PrBeat", file: "_conversation/beats/pr-beat.tsx", description: "Title, number, branch direction and draft, open or merged." },
    { name: "BeatHost", file: "_conversation/engine/beat-host.tsx", description: "Context the cards use to ask the page to open a panel." },
    { name: "StepSpinner · Tag · DiffStat", file: "_shared/ui/step-spinner.tsx", description: "Shared primitives the cards are built from." },
  ],
  props: [
    { name: "StepsBeat", type: "{ steps: Step[]; doneSteps: number }", description: "Steps and how many of them have finished." },
    { name: "EditsBeat", type: "{ files: EditedFile[]; doneSteps: number }", description: "Path, added and removed lines per file." },
    { name: "RunBeat", type: "{ beat: RunBeat; done: boolean }", description: "Command, output lines, result label and ok." },
    { name: "PrBeat", type: "{ beat: PrBeat }", description: "Number, title, branch and state." },
    { name: "BeatHostProvider", type: "{ onShow, open }", description: "open receives the panel target when a card is clicked." },
  ],
  source: CONVERSATION,
} satisfies Example;

export const thinkingIndicator = {
  name: "Thinking Indicator",
  href: "/examples/thinking-indicator/",
  category: "Chat · Status",
  description: "The line shown before the first token: animated dots, elapsed time and a rolling token count.",
  preview: ThinkingPreview,
  interaction: "Time updates every second and the token count rolls to its new value. The tally lives in a ref above the indicator, so it keeps counting when the indicator remounts. The step spinner settles into a tick when its step ends.",
  parts: [
    { name: "Thinking", file: "_conversation/thinking.tsx", description: "The status line. Announced politely to screen readers." },
    { name: "TallyProvider", file: "_conversation/engine/tally.tsx", description: "Shares elapsed seconds and tokens for one reply." },
    { name: "ThinkDots", file: "_shared/ui/think-dots.tsx", description: "The animated mark." },
    { name: "RollText", file: "_shared/ui/roll.tsx", description: "Rolls only the characters that changed." },
    { name: "StepSpinner", file: "_shared/ui/step-spinner.tsx", description: "Spinner that draws a tick when done." },
  ],
  props: [
    { name: "TallyProvider value", type: "RefObject<Tally>", description: "Seconds and tokens so far. Create it with useTallyRef.", required: true },
    { name: "StepSpinner done", type: "boolean", description: "Plays the tick once when it turns true.", required: true },
  ],
  source: CONVERSATION,
} satisfies Example;

export const suggestions = {
  name: "Suggestions",
  href: "/examples/suggestions/",
  category: "Chat · Empty state",
  description: "Opening prompts for an empty chat, with the tools each one will use shown inline.",
  preview: SuggestionsPreview,
  interaction: "Hover a tool mark to lift it and read its name. Click a row to send its full prompt as the first message.",
  parts: [
    { name: "SuggestionRow", file: "_conversation/suggestion.tsx", description: "Icon, text parts and tool marks in one button." },
    { name: "AppMark · AppMarkTip", file: "_shared/ui/app-mark.tsx", description: "Small tile for an integration logo, with a tooltip." },
    { name: "Tooltip", file: "_shared/ui/tooltip.tsx", description: "Portalled label that follows its anchor." },
  ],
  props: [
    { name: "suggestion", type: "Suggestion", description: "Icon, parts to show, the prompt to send and the scripted reply.", required: true },
    { name: "onPress", type: "() => void", description: "Called when the row is clicked.", required: true },
  ],
  source: CONVERSATION,
} satisfies Example;

export const promptInput = {
  name: "Prompt Input",
  href: "/examples/prompt-input/",
  category: "Composer · Input",
  description: "The composer card on its own: an auto-growing textarea with header, start and end slots.",
  preview: PromptInputPreview,
  interaction: "Type and press Enter to send, Shift + Enter for a new line. Use the toggles to see compact, invalid and disabled.",
  parts: [
    { name: "PromptInput", file: "composer/parts/prompt-input.tsx", description: "Frame, textarea, Enter rule and three slots." },
    { name: "AttachButton · AttachmentChips", file: "composer/parts/attach-button.tsx", description: "Fill the start and header slots." },
    { name: "SendButton", file: "composer/parts/send-button.tsx", description: "Fills the end slot." },
  ],
  props: [
    { name: "value", type: "string", description: "Current text.", required: true },
    { name: "onChange", type: "(value: string) => void", description: "Called on every keystroke.", required: true },
    { name: "placeholder", type: "string", description: "Hint in the empty input.", required: true },
    { name: "onEnter", type: "() => void", description: "Enter without Shift and outside IME composition." },
    { name: "header", type: "ReactNode", description: "Slot above the textarea." },
    { name: "start", type: "ReactNode", description: "Left side of the toolbar." },
    { name: "end", type: "ReactNode", description: "Right side of the toolbar." },
    { name: "invalid", type: "boolean", description: "Red border and aria-invalid." },
    { name: "disabled", type: "boolean", description: "Dims the card and blocks typing." },
    { name: "density", type: '"regular" | "compact"', description: "Compact fits side panels." },
  ],
  source: COMPOSER,
} satisfies Example;

export const permissionPicker = {
  name: "Permission Picker",
  href: "/examples/permission-picker/",
  category: "Composer · Settings",
  description: "How much the agent may do without asking, from Ask to Bypass.",
  preview: PermissionPreview,
  interaction: "Open the menu to pick a mode. The trigger shows the selected icon. Arrow keys move, Enter picks. Bypass is shown in red.",
  parts: [
    { name: "PermissionPicker", file: "composer/parts/permission-picker.tsx", description: "Trigger chip and a radio menu." },
    { name: "Menu", file: "components/ui/base/menu.tsx", description: "Base UI Menu with radio items." },
  ],
  props: [
    { name: "value", type: "PermissionMode", description: "Current mode.", required: true },
    { name: "onChange", type: "(next: PermissionMode) => void", description: "Called when a mode is picked.", required: true },
    { name: "modes", type: "PermissionMode[]", description: "Modes to offer. Defaults to all four." },
    { name: "disabled", type: "boolean", description: "Blocks the trigger." },
  ],
  source: COMPOSER,
} satisfies Example;

export const modelPicker = {
  name: "Model Picker",
  href: "/examples/model-picker/",
  category: "Composer · Settings",
  description: "A searchable model list with price bars and a detail footer for the highlighted model.",
  preview: ModelPreview,
  interaction: "Click the model to open a Base UI combobox. Type to filter. Arrow keys move the highlight and the footer follows it. With one model it shows a static label.",
  parts: [
    { name: "ModelPicker", file: "composer/parts/model-picker.tsx", description: "Trigger, search, list and footer." },
    { name: "ModelDetail · CostBar", file: "composer/parts/model-detail.tsx", description: "Context, output and price of one model." },
    { name: "Combobox", file: "components/ui/base/combobox.tsx", description: "Base UI Combobox with the search inside the popup." },
  ],
  props: [
    { name: "catalog", type: "ModelCard[]", description: "Models to offer.", required: true },
    { name: "value", type: "ModelSelection", description: "Selected model key and effort.", required: true },
    { name: "onChange", type: "(next: ModelSelection) => void", description: "Keeps the effort when the new model supports it.", required: true },
    { name: "disabled", type: "boolean", description: "Blocks the trigger." },
  ],
  source: COMPOSER,
} satisfies Example;

export const effortPicker = {
  name: "Effort Picker",
  href: "/examples/effort-picker/",
  category: "Composer · Settings",
  description: "Reasoning effort for the selected model, drawn as a small meter.",
  preview: EffortPreview,
  interaction: "Click the meter to pick a level. Levels come from the model. A model with no levels hides the picker.",
  parts: [
    { name: "EffortPicker", file: "composer/parts/effort-picker.tsx", description: "Trigger and radio menu." },
    { name: "EffortMeter", file: "composer/parts/effort-picker.tsx", description: "Bars filled up to the level." },
  ],
  props: [
    { name: "model", type: "ModelCard", description: "Supplies the levels.", required: true },
    { name: "value", type: "EffortLevel", description: "Current level.", required: true },
    { name: "onChange", type: "(next: EffortLevel) => void", description: "Called when a level is picked.", required: true },
    { name: "disabled", type: "boolean", description: "Blocks the trigger." },
  ],
  source: COMPOSER,
} satisfies Example;

export const contextUsage = {
  name: "Context Usage",
  href: "/examples/context-usage/",
  category: "Composer · Context",
  description: "A token ring for the toolbar with two popovers: a segment breakdown and a short summary with the prompt cache timer.",
  preview: ContextPreview,
  interaction: "Hover or focus the ring to open a Base UI popover. Switch between Breakdown and Summary. Add turns or files to fill it. The ring turns amber at 80% and red at 95%.",
  parts: [
    { name: "TokenCount", file: "composer/parts/context-usage.tsx", description: "Ring and used / window label." },
    { name: "ContextBreakdown", file: "composer/parts/context-usage.tsx", description: "Stacked bar, one row per segment, reserved and free space." },
    { name: "ContextSummary", file: "composer/parts/context-usage.tsx", description: "Percent used, one row per segment and the prompt cache countdown." },
    { name: "ContextUsage", file: "composer/parts/context-usage.tsx", description: "The ring as a hover trigger for either popover." },
  ],
  props: [
    { name: "window", type: "number", description: "Context window in tokens.", required: true },
    { name: "segments", type: "ContextSegment[]", description: "Id, label and tokens for each part.", required: true },
    { name: "reserved", type: "number", description: "Tokens kept free for output." },
    { name: "variant", type: '"breakdown" | "summary"', description: "Popover content. Defaults to breakdown." },
    { name: "cacheSeconds", type: "number", description: "Seconds until the prompt cache expires. Summary only." },
  ],
  source: COMPOSER,
} satisfies Example;

export const topTray = {
  name: "Top Tray",
  href: "/examples/top-tray/",
  category: "Composer · Tray",
  description: "Strips that sit above the input: usage, queued messages, the parent conversation of a child session, the current goal and changed files.",
  preview: TopTrayPreview,
  interaction: "Pick a strip above. Only one shows at a time, by priority queue, child, goal, changes, usage. It slides in and out and respects reduced motion.",
  parts: [
    { name: "TopTray", file: "composer/parts/strips/top-tray.tsx", description: "Animated host for one strip." },
    { name: "QueueStrip · ChildStrip · GoalStrip · ChangesStrip · UsageStrip", file: "composer/parts/strips/", description: "One view per strip kind." },
  ],
  props: [
    { name: "strip", type: "Strip", description: "Strip to show, or undefined to fold away." },
    { name: "collapsed", type: "boolean", description: "Fold to a thin peek.", required: true },
    { name: "onDismissUsage", type: "() => void", description: "Called when the usage strip is dismissed.", required: true },
  ],
  source: COMPOSER,
} satisfies Example;

export const bottomTray = {
  name: "Bottom Tray",
  href: "/examples/bottom-tray/",
  category: "Composer · Tray",
  description: "The tray under the input with directory, repo, branch and the host the agent runs on.",
  preview: BottomTrayPreview,
  interaction: "Each chip opens a Base UI popup. Change the host status above to see the dot. Turn on Mobile and the GitHub mark and host name drop out.",
  parts: [
    { name: "BottomTray", file: "composer/parts/bottom-tray.tsx", description: "Start and end slots under the card." },
    { name: "DirectoryPicker", file: "composer/parts/directory-picker.tsx", description: "Folder or Scratch." },
    { name: "RepoBranchPicker", file: "composer/parts/repo-picker.tsx", description: "Repository and branch." },
    { name: "HostPicker", file: "composer/parts/host-picker.tsx", description: "Host and status dot." },
  ],
  props: [
    { name: "start", type: "ReactNode", description: "Left slot." },
    { name: "end", type: "ReactNode", description: "Right slot." },
  ],
  source: COMPOSER,
} satisfies Example;

export const directoryPicker = {
  name: "Directory Picker",
  href: "/examples/directory-picker/",
  category: "Composer · Workspace",
  description: "Pick the folder the agent works in, or a Scratch sandbox.",
  preview: DirectoryPreview,
  interaction: "Click the chip and type to filter recent and known folders. Type a path that starts with / or ~ to open it.",
  parts: [
    { name: "DirectoryPicker", file: "composer/parts/directory-picker.tsx", description: "Grouped Base UI combobox with an Open row." },
  ],
  props: [
    { name: "value", type: "string | null", description: "Folder path, null for Scratch.", required: true },
    { name: "onChange", type: "(path: string | null) => void", description: "Called when a folder is picked.", required: true },
    { name: "directories", type: "string[]", description: "Known folders.", required: true },
    { name: "recent", type: "string[]", description: "Shown first." },
    { name: "allowScratch", type: "boolean", description: "Offer Scratch. Defaults to true." },
  ],
  source: COMPOSER,
} satisfies Example;

export const repoBranchPicker = {
  name: "Repo & Branch",
  href: "/examples/repo-branch-picker/",
  category: "Composer · Workspace",
  description: "A repository picker and a branch picker that can create a branch, used alone or as one pair.",
  preview: RepoPreview,
  interaction: "Pick a repo and the branch resets to its default. Type a branch name that does not exist to create it.",
  parts: [
    { name: "RepoBranchPicker", file: "composer/parts/repo-picker.tsx", description: "Repo and branch as one control." },
    { name: "RepoSelect", file: "composer/parts/repo-picker.tsx", description: "Searchable repo list with private marks." },
    { name: "BranchSelect", file: "composer/parts/repo-picker.tsx", description: "Searchable branches with a create row." },
  ],
  props: [
    { name: "repos", type: "GithubRepo[]", description: "Repositories to offer.", required: true },
    { name: "value", type: "RepoRef", description: "Repo and branch.", required: true },
    { name: "onChange", type: "(next: RepoRef) => void", description: "Called on any change.", required: true },
    { name: "branchesOf", type: "(repo: string) => string[]", description: "Branches of a repo.", required: true },
    { name: "onCreateBranch", type: "(repo: string, branch: string) => void", description: "Shows the create row." },
  ],
  source: COMPOSER,
} satisfies Example;

export const queueSteer = {
  name: "Queue & Steer",
  href: "/examples/queue-steer/",
  category: "Composer · States",
  description: "Follow-ups sent during a run: queued for later, edited in place, or steered into the current run.",
  preview: QueueSteerPreview,
  interaction: "Send while the run is going and Enter steers the message in after the current step. Press Command + Enter to queue it instead, or the arrow on a queued item to steer it later. Press the pencil to edit, Enter saves and Escape cancels. Stop keeps the queue.",
  parts: [
    { name: "QueueStrip", file: "composer/parts/strips/queue-strip.tsx", description: "Queued items with edit, steer and remove." },
    { name: "SendButton", file: "composer/parts/send-button.tsx", description: "Steers on click. Its split menu queues." },
    { name: "PromptComposer", file: "composer/prompt-composer.tsx", description: "The assembled composer in its busy state." },
  ],
  props: [
    { name: "messages", type: "QueuedMessage[]", description: "Queued items with text and mode.", required: true },
    { name: "onEdit", type: "(id, text) => void", description: "Save an edited item. Hides the pencil when missing." },
    { name: "onSteer", type: "(id) => void", description: "Move a queued item into the current run." },
    { name: "onRemove", type: "(id) => void", description: "Drop an item from the queue.", required: true },
  ],
  source: COMPOSER,
} satisfies Example;

export const fileLibrary = {
  name: "File Library",
  href: "/examples/file-library/",
  category: "Agents · Workspace",
  description: "A workspace for shared folders, private files and reusable document templates.",
  preview: FileLibraryPreview,
  interaction: "Filter folders and templates independently, switch to a list, or open a project. Use Command or Control + K to search the workspace.",
} satisfies Example;

export const promptHistory = {
  name: "Prompt History",
  href: "/examples/prompt-history/",
  preview: PromptHistoryPreview,
  category: "Agents · History",
  description: "A prompt timeline with editable branches, file tags and per-turn costs.",
  interaction: "Edit a prompt to start a new version. Open a faded prompt to switch back. Use the arrow keys to move, Enter to edit or send, and Escape to cancel.",
} satisfies Example;

export const upgradeGate = {
  name: "Upgrade Gate",
  href: "/examples/upgrade-gate/",
  category: "Composer · States",
  description: "A plan-gated composer: an upgrade notice tucks under the card and the input stays disabled until the plan allows it.",
  preview: UpgradeGatePreview,
  interaction:
    "Free plan keeps the gate up and the composer disabled; the send button shows a not-allowed arrow. Pick Max plan or press Explore plans to fold the notice away and unlock typing, Enter sends.",
  parts: [
    { name: "UpgradeGate", file: "_upgrade-gate/upgrade-gate.tsx", description: "Info, title, detail and a raised action button in the strip band above the card. Folds to zero height with reduced-motion handling." },
    { name: "PromptInput · SendButton", file: "composer/parts/", description: "The disabled card and the empty-state arrow." },
  ],
  props: [
    { name: "gated", type: "boolean", description: "Shows the notice and keeps the composer disabled.", required: true },
    { name: "title", type: "string", description: "Bold line, e.g. Upgrade to use X.", required: true },
    { name: "detail", type: "string", description: "Secondary line naming the plans." },
    { name: "action / onAction", type: "string / () => void", description: "The raised button, usually Explore plans." },
  ],
  source: COMPOSER,
} satisfies Example;

export const composerStates = {
  name: "Composer States",
  href: "/examples/composer-states/",
  category: "Composer · States",
  description: "The full composer in every state it can be in, next to the run status line.",
  preview: StatesPreview,
  interaction: "Every sample is live. Open the pickers, send in the error sample, or stop the busy one.",
  parts: [
    { name: "PromptComposer", file: "composer/prompt-composer.tsx", description: "The assembled composer." },
    { name: "AiStatus", file: "ai-status.tsx", description: "Run status for thinking, researching, analyzing, writing, done and error." },
  ],
  props: [
    { name: "busy", type: "boolean", description: "The agent run is still going." },
    { name: "busyPolicy", type: '"block" | "queue" | "steerable"', description: "What Enter does while busy." },
    { name: "disabled", type: "boolean", description: "Turns every control off." },
    { name: "density", type: '"regular" | "compact"', description: "Compact fits side panels." },
  ],
  source: COMPOSER,
} satisfies Example;

export const agentMessage = {
  name: "Agent Message",
  href: "/examples/agent-message/",
  category: "Message · Rendering",
  description: "An assistant shares its plan, uses tools and streams a Markdown answer with sources and actions.",
  preview: AgentMessagePreview,
  interaction: "The turn plays on its own inside a following scroll area. Turn on Fail to see the error with Retry. Hover the footer to copy, rate or regenerate.",
  parts: [
    { name: "Message", file: "_message/message.tsx", description: "Shell for user, assistant and system rows, with avatar, name, time, attachments and footer slots." },
    { name: "MessageAttachments", file: "_message/message.tsx", description: "File chips above a user message." },
    { name: "MessageError", file: "_message/message.tsx", description: "Inline failure with an optional Retry." },
    { name: "TypingDots", file: "_message/message.tsx", description: "Status before the first token." },
    { name: "Plan", file: "_message/plan.tsx", description: "Shows the current step and completed count as the turn progresses." },
    { name: "DisclosureRow", file: "_message/disclosure-row.tsx", description: "The shared row behind thinking, tools, search and swarm." },
  ],
  props: [
    { name: "role", type: '"user" | "assistant" | "system"', description: "Layout of the row.", required: true },
    { name: "name / avatar / time", type: "string / ReactNode / string", description: "Optional header of an assistant message." },
    { name: "attachments", type: "ReactNode", description: "Rendered above a user bubble." },
    { name: "footer", type: "ReactNode", description: "Usually MessageActions, sources or both." },
  ],
  source: MESSAGE,
} satisfies Example;

export const documentMarkdown = {
  name: "Document Markdown",
  href: "/examples/document-markdown/",
  category: "Message · Rendering",
  description: "Long-form Markdown with serif headings, section links, notes and tables.",
  preview: DocumentMarkdownPreview,
  parts: [
    { name: "DocumentMarkdown", file: "document-markdown/document-markdown.tsx", description: "Renders a Markdown document with section permalinks and copyable code." },
    { name: "Paper styles", file: "document-markdown/document-markdown.css", description: "Type scale, spacing and surface colors for both themes." },
  ],
  props: [
    { name: "children", type: "string", description: "Markdown source.", required: true },
    { name: "eyebrow", type: "string", description: "Section label above the title." },
    { name: "id", type: "string", description: "Stable document ID for section links." },
  ],
} satisfies Example;

export const articleList = {
  name: "Article List",
  href: "/examples/article-list/",
  category: "Message · Rendering",
  description: "Titled topic lists whose rows open Markdown articles.",
  preview: ArticleListPreview,
  parts: [
    { name: "ArticleList", file: "article-list/article-list.tsx", description: "A heading over a bordered list of whole-row links." },
    { name: "List styles", file: "article-list/article-list.css", description: "Row borders and hover states on the document tokens." },
    { name: "Topic registry", file: "article-list/topics.ts", description: "Sections and Markdown bodies shared by the list and its article pages." },
  ],
  props: [
    { name: "title", type: "string", description: "Heading above the list.", required: true },
    { name: "items", type: "ArticleListItem[]", description: "Each row has an href and a title.", required: true },
  ],
} satisfies Example;

export const markdownRenderer = {
  name: "Markdown",
  href: "/examples/markdown/",
  category: "Message · Rendering",
  description: "Model output as Markdown: headings, emphasis, lists, task lists, tables, quotes, code with copy, footnotes and CJK text.",
  preview: MarkdownPreview,
  interaction: "Static shows every format at once. Streaming replays the same text and closes unfinished syntax while it grows.",
  parts: [
    { name: "Markdown", file: "_message/markdown.tsx", description: "Wraps @pierre/words with highlighting, safe links and blocked images." },
    { name: "message.css", file: "_message/message.css", description: "Neutral overrides for task lists, strikethrough, mark and kbd." },
  ],
  props: [
    { name: "children", type: "string", description: "Markdown source.", required: true },
    { name: "streaming", type: "boolean", description: "Repairs open syntax and fades in new text. Defaults to false." },
    { name: "images", type: "boolean", description: "Allow remote images. Off by default so output cannot leak data through image URLs." },
    { name: "size", type: '"body" | "small"', description: "Small is used inside thinking and tool details." },
  ],
  source: MESSAGE,
} satisfies Example;

export const smoothStreaming = {
  name: "Smooth Streaming",
  href: "/examples/smooth-streaming/",
  category: "Message · Rendering",
  description: "A hook that turns bursty token chunks into a steady reveal, side by side with the raw stream.",
  preview: StreamingPreview,
  interaction: "Both columns share one stream. Use the output controls to choose a document, switch between random bursts and fast fixed chunks, or replay from the beginning.",
  parts: [{ name: "useSmoothStream", file: "_message/use-smooth-stream.ts", description: "Returns the visible slice and whether it has caught up." }],
  props: [
    { name: "target", type: "string", description: "Everything received so far.", required: true },
    { name: "minRate", type: "number", description: "Floor speed in characters per second. Defaults to 60." },
    { name: "lag", type: "number", description: "Seconds a burst takes to drain. Defaults to 0.6." },
  ],
  source: MESSAGE,
} satisfies Example;

export const shimmerText = {
  name: "Shimmer Text",
  href: "/examples/shimmer-text/",
  category: "Message · Rendering",
  description: "A neutral highlight sweeps across a working status label.",
  preview: ShimmerTextPreview,
  interaction: "Switch between Working and Complete to see the label settle when the review ends. With reduced motion, both states use solid text.",
  parts: [{ name: "ShimmerText", file: "_shared/ui/shimmer-text.tsx", description: "An inline span styled with the shared ink colors." }],
  props: [
    { name: "children", type: "ReactNode", description: "The status text.", required: true },
    { name: "active", type: "boolean", description: "Runs the sweep while true. Defaults to true." },
    { name: "className", type: "string", description: "Additional classes for the span." },
  ],
} satisfies Example;

export const shadowScroll = {
  name: "Shadow Scroll",
  href: "/examples/shadow-scroll/",
  category: "Message · Layout",
  description: "A scroll area that fades its edges only where content hides, and can follow new content to the bottom.",
  preview: ShadowScrollPreview,
  interaction: "The left list grows every second and stays pinned. Scroll up to stop following, then press Jump to latest. The right list only fades.",
  parts: [{ name: "ShadowScroll", file: "_message/shadow-scroll.tsx", description: "Mask fades, pin to bottom and the jump button." }],
  props: [
    { name: "follow", type: "boolean", description: "Pin to the bottom while content grows." },
    { name: "fade", type: "number", description: "Fade size in pixels. Defaults to 32." },
    { name: "jumpLabel", type: "string", description: "Label of the jump button." },
    { name: "contentClassName", type: "string", description: "Class of the inner content box." },
  ],
  source: MESSAGE,
} satisfies Example;

export const shadowExpand = {
  name: "Shadow Expand",
  href: "/examples/shadow-expand/",
  category: "Message · Layout",
  description: "A collapsed text block that fades its lower edge and opens to the full height.",
  preview: ShadowExpandPreview,
  interaction: "Press the chevron to open the full prompt, then press it again to collapse. Short content does not show the control.",
  parts: [{ name: "ShadowExpand", file: "_message/shadow-expand.tsx", description: "Overflow detection, the bottom mask and the toggle." }],
  props: [
    { name: "collapsedHeight", type: "number", description: "Visible height while collapsed in pixels. Defaults to 160." },
    { name: "fade", type: "number", description: "Bottom fade size in pixels. Defaults to 64." },
    { name: "contentClassName", type: "string", description: "Class of the inner content box." },
  ],
  source: MESSAGE,
} satisfies Example;

export const messageActions = {
  name: "Message Actions",
  href: "/examples/message-actions/",
  category: "Message · Footer",
  description: "A footer toolbar for any message: copy, feedback, regenerate, a more menu and model or token meta.",
  preview: ActionsPreview,
  interaction: "Click copy, the thumbs or regenerate. Open the more menu for branch, read aloud, share and delete. The second and third rows only show on hover or focus.",
  parts: [
    { name: "MessageActions", file: "_message/message-actions.tsx", description: "Toolbar with tooltips, a Base UI menu and a meta slot." },
    { name: "useCopyAction / feedbackActions / retryAction", file: "_message/message-actions.tsx", description: "Ready made actions." },
  ],
  props: [
    { name: "actions", type: "MessageAction[]", description: "Id, label, icon, pressed and onSelect.", required: true },
    { name: "menu", type: "MessageMenuItem[]", description: "Items in the more menu. Use danger and separated for delete." },
    { name: "meta", type: "ReactNode", description: "Trailing text such as model, tokens and time." },
    { name: "reveal", type: '"always" | "hover"', description: "Hover hides it until the message is hovered or focused." },
  ],
  source: MESSAGE,
} satisfies Example;

export const thinkingBlock = {
  name: "Thinking",
  href: "/examples/thinking/",
  category: "Message · Blocks",
  description: "A thinking row that shimmers while it streams, reports the time and folds away.",
  preview: ThinkingBlockPreview,
  interaction: "The live row opens while streaming and closes one second after it ends. Click any row to open or close it.",
  parts: [{ name: "Thinking", file: "_message/thinking.tsx", description: "Timer, auto close and the Markdown body." }],
  props: [
    { name: "children", type: "string", description: "Thinking text as Markdown." },
    { name: "streaming", type: "boolean", description: "Whether text is still arriving.", required: true },
    { name: "seconds", type: "number", description: "Known duration for history items." },
    { name: "autoClose / defaultOpen", type: "boolean", description: "Folding behavior." },
    { name: "labels / icon", type: "object / ReactNode", description: "Rename the row for planning or other steps." },
    { name: "redacted", type: "boolean", description: "Shows a hidden notice instead of text." },
  ],
  source: MESSAGE,
} satisfies Example;

export const toolOutput = {
  name: "Tool Output",
  href: "/examples/tool-output/",
  category: "Message · Blocks",
  description: "A generic tool call row with waiting, running, done and failed states, and details for input, output and terminal runs.",
  preview: ToolOutputPreview,
  interaction: "Three tools run in order inside a group. Click a row to see its input and output, or copy them. The failed and waiting rows show the other states.",
  parts: [
    { name: "ToolCall", file: "_message/tool-call.tsx", description: "Row with verb, summary, duration and status." },
    { name: "ToolGroup", file: "_message/tool-call.tsx", description: "Folds several calls under one line." },
    { name: "ToolInput / ToolOutput / ToolTerminal", file: "_message/tool-call.tsx", description: "Detail sections with copy." },
  ],
  props: [
    { name: "name", type: "string", description: "Tool name, used when no verb is given.", required: true },
    { name: "status", type: '"pending" | "running" | "done" | "error"', description: "Current state.", required: true },
    { name: "verb", type: "{ active, done }", description: "Reading and Read, Running and Ran." },
    { name: "summary / icon / duration", type: "ReactNode / ReactNode / number", description: "Row content." },
    { name: "children", type: "ReactNode", description: "Details shown when the row opens." },
  ],
  source: MESSAGE,
} satisfies Example;

export const plan = {
  name: "Plan",
  href: "/examples/plan/",
  category: "Message · Tools",
  description: "A plan card that waits for approval, then tracks each step with a status, its time and a progress bar.",
  preview: PlanPreview,
  interaction: "Press Start to approve the plan. The active step shimmers and its time counts up. Collapse the card to keep only the current step and the progress bar. Select a state to pause there, and Replay starts again.",
  parts: [
    { name: "TeamPlan", file: "_live-session/team-plan.tsx", description: "Collapsible header with the agent count, step position and run state, a progress bar, and the step list with status icons." },
    { name: "StepIcon", file: "_live-session/step-icon.tsx", description: "Pending, active and done marks for each step." },
  ],
  props: [
    { name: "agentCount", type: "number", description: "Number of agents working on the plan, shown in the header.", required: true },
    { name: "steps", type: "PlanStep[]", description: "Each step has an id, title, status (pending, active or done), optional seconds and the agents on it.", required: true },
    { name: "elapsed", type: "number", description: "Run time in seconds shown in the state line.", required: true },
    { name: "picked", type: "AgentId | null", description: "Fades steps that the picked agent does not work on.", required: true },
    { name: "title", type: "string", description: "Header title. Defaults to Team plan." },
    { name: "defaultOpen", type: "boolean", description: "Starts with the step list expanded. Defaults to true." },
    { name: "onApprove", type: "() => void", description: "Shows a Start button while every step is pending." },
  ],
} satisfies Example;

export const webSearch = {
  name: "Web Search",
  href: "/examples/web-search/",
  category: "Message · Blocks",
  description: "Search progress, results, inline citations with previews and a numbered source list.",
  preview: SearchPreview,
  interaction: "Sites appear as they are read. Open the row for queries and results. Hover a number in the answer to preview its source.",
  parts: [
    { name: "WebSearch", file: "_message/web-search.tsx", description: "Searching and searched states with a site stack." },
    { name: "Citation", file: "_message/web-search.tsx", description: "Inline number with a Base UI hover popover." },
    { name: "SourceList", file: "_message/web-search.tsx", description: "Numbered chips for the footer." },
  ],
  props: [
    { name: "queries", type: "string[]", description: "Queries sent so far.", required: true },
    { name: "sources", type: "SearchSource[]", description: "Title, url, snippet and date.", required: true },
    { name: "status", type: '"searching" | "done"', description: "Current state.", required: true },
  ],
  source: MESSAGE,
} satisfies Example;

export const subagentSwarm = {
  name: "Subagent Swarm",
  href: "/examples/subagent-swarm/",
  category: "Agents · Delegation",
  description: "Several subagents working in parallel, each with a live step, progress and result.",
  preview: SwarmPreview,
  interaction: "Three slots run at once and the reviewer waits until the others finish. One agent fails on purpose. Replay to start again.",
  parts: [
    { name: "Swarm", file: "_message/swarm.tsx", description: "Header with counts and a grid of agent tiles." },
    { name: "AgentOrb", file: "_message/swarm.tsx", description: "Status mark with a spinning ring while working." },
    { name: "SwarmSummary", file: "_message/swarm.tsx", description: "Working, done and failed counts." },
  ],
  props: [
    { name: "title", type: "string", description: "Header text.", required: true },
    { name: "agents", type: "SwarmAgent[]", description: "Name, role, task, status, step and progress.", required: true },
    { name: "lead", type: "ReactNode", description: "Optional content between header and grid." },
    { name: "columns", type: "1 | 2 | 3", description: "Grid columns at wide sizes. Defaults to 2." },
  ],
  source: MESSAGE,
} satisfies Example;

export const workLog = {
  name: "Work Log",
  href: "/examples/work-log/",
  category: "Chat · Logs",
  description: "A folding log of what the agent did while it worked: reads, searches, commands, edits and thinking, with time and lines changed.",
  preview: WorkLogPreview,
  interaction:
    "Steps stream in and the newest one shimmers. Pick Rail, Timeline or Ticker on top, and Group to merge runs of reads or searches. Click the header to fold the log. Thinking, commands with output and notes open on click.",
  parts: [
    { name: "WorkLog", file: "_message/work-log.tsx", description: "Header with timer and diff stat, and the scrolling step list." },
    { name: "Ticker", file: "_message/work-log.tsx", description: "One line that rolls to the newest step while folded." },
    { name: "DiffStat", file: "_message/work-log.tsx", description: "Added and removed line counts." },
    { name: "ShadowScroll", file: "_message/shadow-scroll.tsx", description: "Caps the height, fades the edges and follows new steps." },
  ],
  props: [
    { name: "steps", type: "WorkStep[]", description: "read, search, list, run, edit, think, web or note.", required: true },
    { name: "status", type: '"working" | "done" | "stopped" | "failed"', description: "Sets the header text. Working counts time by itself.", required: true },
    { name: "seconds", type: "number", description: "Known duration for history items." },
    { name: "added / removed", type: "number", description: "Lines changed, shown next to the time." },
    { name: "variant", type: '"rail" | "timeline" | "ticker"', description: "Visual style. Defaults to rail." },
    { name: "group", type: "boolean", description: "Merges runs of the same read, search or list step." },
    { name: "defaultOpen / maxHeight", type: "boolean / number", description: "Starting fold and the list height cap." },
  ],
  source: MESSAGE,
} satisfies Example;

export const liveSession = {
  name: "Live Session",
  href: "/examples/live-session/",
  category: "Agents · Collaboration",
  description: "A team of agents chatting while they work, with the team plan and the shared context beside the conversation.",
  interaction:
    "The scene replays on its own. Click an agent tab to dim the rest and fade the plan steps it does not own. Type @ to name an agent, press Enter to send. Click a message to open its details, a file chip to preview it, or Reply on a question that needs you.",
  parts: [
    { name: "LiveSession", file: "_live-session/live-session.tsx", description: "Lays out chat, plan and context, and holds the picked agent." },
    { name: "AgentChat", file: "_live-session/agent-chat.tsx", description: "Tabs, message stream, composer and file preview." },
    { name: "MessageStream · ChatMessage", file: "_live-session/message-stream.tsx", description: "Scrolling stream that keeps to the bottom and shows a new count when scrolled up." },
    { name: "Composer", file: "_live-session/composer.tsx", description: "Input with @ mention menu, recipient and reply draft." },
    { name: "TeamPlan", file: "_live-session/team-plan.tsx", description: "Plan header, run timer and step list with status icons." },
    { name: "ContextWindow", file: "_live-session/context-window.tsx", description: "Token count, pixel grid and one row per segment." },
    { name: "useLiveSession", file: "_live-session/use-live-session.ts", description: "Plays a timed script into session state and loops it." },
  ],
  props: [
    { name: "agents", type: "Agent[]", description: "Name, model, mark pattern and color of each participant.", required: true },
    { name: "session", type: "SessionState", description: "Visible agents, stream items, plan steps and context segments.", required: true },
    { name: "agentCount", type: "number", description: "Agents shown in the plan header.", required: true },
    { name: "elapsed", type: "number", description: "Run time in seconds.", required: true },
    { name: "onSend", type: "(draft: Draft) => void", description: "Called with recipient, text and the quoted message.", required: true },
  ],
  source: "Recreated from the behavior of a reference Live Session block. Colors and spacing are the reference values for now.",
} satisfies Example;

export const traceWaterfall = {
  name: "Trace Waterfall",
  href: "/examples/trace-waterfall/",
  category: "Observe · Traces",
  description: "Every model call, tool call and sub-agent of a run as a bar on a live timeline, with cost and tokens per step.",
  interaction:
    "The run plays at six times speed and loops. The time axis widens as the run grows. Click a row for its details, the chevron or Left and Right arrows to fold a branch, Up and Down to move. A folded branch keeps its calls as small marks on its bar. The slowest finished call is tagged.",
  parts: [
    { name: "TraceWaterfall", file: "_trace-waterfall/trace-waterfall.tsx", description: "Holds folds and the selected row, handles keys and places the details card." },
    { name: "TraceHeader", file: "_trace-waterfall/trace-header.tsx", description: "Title, task, live state and six totals." },
    { name: "TraceRow", file: "_trace-waterfall/trace-row.tsx", description: "One span: name column, bar, marks and the duration tag." },
    { name: "SpanPopover", file: "_trace-waterfall/span-popover.tsx", description: "Details for one span: status, duration, cost, tokens, error and input." },
    { name: "TraceLayer", file: "_trace-waterfall/trace-axis.tsx", description: "Axis ticks and the now line." },
    { name: "viewAt", file: "_trace-waterfall/trace-model.ts", description: "Turns spans and a clock value into rows, totals and the axis range." },
    { name: "useTraceClock", file: "_trace-waterfall/use-trace-clock.ts", description: "Plays a run at a chosen speed, holds the end and loops." },
  ],
  props: [
    { name: "spans", type: "Span[]", description: "Id, parent, kind, title, start, duration, cost, tokens and an optional failure.", required: true },
    { name: "now", type: "number", description: "Clock value in milliseconds. Spans that have not started stay hidden.", required: true },
    { name: "task", type: "string", description: "Text next to the title.", required: true },
    { name: "title", type: "string", description: "Header title. Defaults to Trace." },
    { name: "defaultFolded", type: "ReadonlySet<string>", description: "Span ids that start folded." },
  ],
  source: "Recreated from the behavior of a reference trace view. Colors and spacing are the reference values for now.",
} satisfies Example;

export const memoryGraph = {
  name: "Memory Graph",
  href: "/examples/memory-graph/",
  category: "Agents · Memory",
  description: "An assistant with its remembered facts, their sources and the tools it can use.",
  interaction: "Follow the light as the assistant uses a tool or learns a fact. Open a card to change access or forget a memory. Select the assistant to add files or connect a tool.",
} satisfies Example;

export const fanOutGrid = {
  name: "Fan-out Grid",
  href: "/examples/fan-out-grid/",
  category: "Agents · Workflows",
  description: "Track 240 parallel lead enrichment tasks by status, cost and time remaining.",
  interaction: "Hover a cell for details or click to pin it. Arrow keys move between tasks, Enter pins and Escape dismisses. Select a status to dim other cells, or retry failed tasks.",
} satisfies Example;

export const fallbackChain = {
  name: "Fallback Chain",
  href: "/examples/fallback-chain/",
  category: "Agents · Routing",
  description: "Follow a support request across four models with a five-second timeout for each attempt.",
  interaction: "Hover or focus a model to inspect its region, price and outcome. Inspect the request and response for the ticket and delivered summary.",
} satisfies Example;

export const agentMonitor = {
  name: "Agent Monitor",
  href: "/examples/agent-monitor/",
  category: "Agents · Status",
  description: "One agent’s current step, tool history, elapsed time and cost.",
  interaction: "Pause the run, approve a release or retry a failed step. Select a row or a time segment for details. Fold the card to follow the run as a tool stack.",
} satisfies Example;

export const flowBuilder = {
  name: "Flow Builder",
  href: "/examples/flow-builder/",
  category: "Agents · Workflows",
  description: "Build and test an onboarding workflow with two paths for new accounts.",
  interaction: "Use the + on a line to add a step or split a path. Drag the background to pan. Select a step to remove it, or use Option and the arrow keys to move it. Run test follows the active path.",
} satisfies Example;

export const handoffRelay = {
  name: "Handoff Relay",
  href: "/examples/handoff-relay/",
  category: "Agents · Delegation",
  description: "A task passes through four agents with a live activity log, elapsed time and running cost.",
  preview: HandoffRelayPreview,
  interaction: "Pause or replay the run. Open an agent to inspect its tools, handoffs and cost, or jump to its turn. Arrow keys move between agents.",
} satisfies Example;

export const agentHandoff = {
  name: "Agent Handoff",
  href: "/examples/agent-handoff/",
  category: "Agents · Delegation",
  description: "Follow a task through research, writing and review, including the context each agent passes on.",
  interaction: "Open an agent to inspect its task and tools. Expand a handoff to see what arrived or add back a missing item. Drag a handoff to a later agent, or double-tap the handoff and select the agent.",
} satisfies Example;

export const reviewCenter = {
  name: "Review Center",
  href: "/examples/review-center/",
  category: "Agents · Review",
  description: "Review proposed changes, plans and payments in a risk-sorted queue.",
  interaction: "Choose a request or filter the queue. Press F to read flagged notes, A to approve, E to edit, R to reject or S to skip. Press Z to undo the last decision.",
} satisfies Example;

export const agentCrew = {
  name: "Agent Crew",
  href: "/examples/agent-crew/",
  category: "Agents · Delegation",
  description: "A project team with live handoffs, context usage and controls for each agent.",
  interaction: "Switch projects to see another crew. Use the arrow keys to move between cards. Open a card to inspect its usage, send an instruction or steer its work.",
} satisfies Example;

export const agentFindings = {
  name: "Agent Findings",
  href: "/examples/agent-findings/",
  category: "Agents · Review",
  description: "Follow four reviewers through a verification run and see findings as they arrive.",
  interaction: "Select a reviewer to filter the feed. Select the reviewer again or clear its chip to see all findings. Replay restarts the checks.",
} satisfies Example;

export const dailyBriefing = {
  name: "Daily Briefing",
  href: "/examples/daily-briefing/",
  category: "Agents · Workspace",
  description: "Six scenes follow an assistant from its morning brief to a live business report.",
  interaction: "Select a chapter to jump into the story. With reduced motion enabled, each chapter opens on a still frame.",
} satisfies Example;

export const agentWorkbench = {
  name: "Agent Workbench",
  href: "/examples/agent-workbench/",
  category: "Agents · Workspace",
  description: "Follow one request from its sender through an assistant, attached files and connected tools.",
  interaction: "Select the assistant, a file or a tool for its details. The active connection lights up as the request progresses. Escape closes the details.",
} satisfies Example;

export const agentTree = {
  name: "Agent Tree",
  href: "/examples/agent-tree/",
  category: "Agents · Delegation",
  description: "A live delegation tree with status, elapsed time and cost for each branch.",
  interaction: "Fold a branch with its count button. Open a waiting or failed count to answer the agent. Replay starts a new run.",
} satisfies Example;

export const runTimeline = {
  name: "Run Timeline",
  href: "/examples/run-timeline/",
  category: "Observe · Runs",
  description: "The steps of an agent run as bars on a fixed time axis, added one by one as the run goes.",
  interaction:
    "The run plays in real time and loops. A new step slides in when it starts, its bar grows and its time counts up, and a line marks now. Sub-agent steps nest under their parent. A failed step turns red. Click a step to select it.",
  parts: [
    { name: "RunTimeline", file: "_run-timeline/run-timeline.tsx", description: "Legend, axis and the step rows. Selection can be controlled or local." },
    { name: "TimelineRow", file: "_run-timeline/timeline-row.tsx", description: "One step: tile, name, bar and time tag." },
    { name: "StepTile", file: "_run-timeline/step-tile.tsx", description: "Icon for thinking and tool steps, a pixel mark for sub-agents." },
    { name: "TimelineAxis · TimelineLines", file: "_run-timeline/timeline-axis.tsx", description: "Time labels, dashed guides and the now line." },
    { name: "viewAt", file: "_run-timeline/timeline-model.ts", description: "Turns steps and a clock value into the rows to show, with status and elapsed time." },
    { name: "useRunClock", file: "_run-timeline/use-run-clock.ts", description: "Real-time clock that holds at the end and loops." },
  ],
  props: [
    { name: "steps", type: "Step[]", description: "Id, label, kind, start, duration, parent, tool and an optional failure.", required: true },
    { name: "now", type: "number", description: "Clock value in seconds. Steps that have not started stay hidden.", required: true },
    { name: "range", type: "number", description: "Seconds covered by the axis.", required: true },
    { name: "selectedId / onSelect", type: "string | null / (id) => void", description: "Controlled selection. Omit to let the timeline keep it." },
    { name: "label", type: "string", description: "Accessible name of the section." },
  ],
  source: "Recreated from the behavior of a reference run detail screen. Colors and spacing are the reference values for now.",
} satisfies Example;

export const contextWindow = {
  name: "Context Window",
  href: "/examples/context-window/",
  category: "Observe · Context",
  description: "How full a model's context window is, by part, as a map or a block grid, in an open card, a folded row or a compact card.",
  preview: ContextWindowPreview,
  interaction:
    "Each request is estimated while it is live, then counted. Hover a legend chip, a row, a tile or a cell to light what it stands for. Switch between the map and the grid, pick a part in the contents tabs, and fold the card to one line. Replay restarts the requests.",
  parts: [
    { name: "ContextWindow", file: "_context-window/context-window.tsx", description: "Head, layout switch and the shared focus. Fold, look and tab can be controlled or local." },
    { name: "ContextStats", file: "_context-window/context-stats.tsx", description: "Tokens used, health, headroom and the prompt cache. The compact layout uses a figure row." },
    { name: "ContextViz", file: "_context-window/context-viz.tsx", description: "The tile map, the block grid and their tip." },
    { name: "ContextLegend · ContextPartRows", file: "_context-window/context-legend.tsx", description: "Part chips with the look switch, or one row per part in the compact card." },
    { name: "ContextContents", file: "_context-window/context-contents.tsx", description: "Tabs and the largest items first, with Show all." },
    { name: "ContextFoot · ContextSpark", file: "_context-window/context-session.tsx", description: "Crumbs, turn notes and the session line against the window." },
    { name: "tilesOf · cellsOf", file: "_context-window/context-model.ts", description: "Pure layout of the tiles and the 400 cells, plus health, headroom and number formats." },
    { name: "useContextScript", file: "_context-window/use-context-script.ts", description: "Plays the demo requests, each live and then counted, and holds on the last." },
  ],
  props: [
    { name: "prompt", type: "Prompt", description: "Window, tokens, parts with items, and whether the count is the vendor's.", required: true },
    { name: "live", type: "boolean", description: "The request is under way. Defaults to false." },
    { name: "layout", type: "\"full\" | \"compact\"", description: "Defaults to full." },
    { name: "title", type: "string", description: "Card title. Defaults to Context window." },
    { name: "agent / model", type: "{ name, icon } / { id, icon }", description: "Route shown in the head." },
    { name: "cache / liveCache", type: "PromptCache | null", description: "This request's cache, and the last answered one shown dimmed while live." },
    { name: "session", type: "{ points, at, crumbs, onPoint }", description: "Session line, headroom and footer path." },
    { name: "foldable · collapsed / onCollapsedChange", type: "boolean · boolean / (collapsed) => void", description: "Folds the full card to one line. Omit collapsed to let the card keep it." },
    { name: "look / onLookChange", type: "\"map\" | \"grid\"", description: "Controlled or local, like tab." },
    { name: "tab / onTabChange", type: "\"all\" | PartKind", description: "Contents tab." },
    { name: "onSelectItem", type: "(part, item?) => void", description: "Makes tiles, cells, chips and rows clickable. Omit it and nothing is." },
  ],
  source: "Recreated from the behavior of a reference routing page. Colors and spacing are the reference values.",
} satisfies Example;

export const langfuseTrace = {
  name: "Langfuse Trace",
  href: "/examples/langfuse-trace/",
  category: "Observe · Traces",
  description: "One Langfuse trace as a waterfall of steps, with totals, filters, failure tracking and a details panel.",
  interaction:
    "Click a step to open its details on the right: timing, first token and speed, the token split between new, cached and output, the failure path and its input and output, which load on demand. With nothing selected the panel summarizes the trace. Filter by generations, tools or errors, hide instant steps, fold branches with the chevrons or the arrow keys, and jump to the failing step. Traces above 60 steps start folded below the second level.",
  parts: [
    { name: "TraceView", file: "_langfuse/trace-view.tsx", description: "Holds the filter, folds and selection, and lays out the head, toolbar, waterfall and panel." },
    { name: "TraceHead", file: "_langfuse/trace-head.tsx", description: "Title, status, jump to failure and the six totals. Tokens show the cached share and a split bar." },
    { name: "NodeRow", file: "_langfuse/node-row.tsx", description: "One step: a bar for work, a bracket for wrapper spans, a diamond for instant steps, and a hatched wait before the first token." },
    { name: "NodePanel · TraceSummary", file: "_langfuse/node-panel.tsx", description: "Details of the selected step, or a summary of the trace when none is selected." },
    { name: "toSession · toTraces", file: "_langfuse/to-trace.ts", description: "Turns Langfuse observation rows into traces with a tree, totals and failure origins." },
    { name: "readObservations", file: "_langfuse/observation.ts", description: "Validates a Langfuse v2 observations response at the boundary." },
    { name: "View model", file: "_langfuse/view-model.ts", description: "Filters, default folds, the axis, slowest steps, failure path and output speed." },
  ],
  props: [
    { name: "trace", type: "Trace", description: "A trace from toTraces or toSession.", required: true },
    { name: "loadIo", type: "(node: TraceNode) => Promise<{ input?: string; output?: string }>", description: "Loads input and output when a step opens. Keep the function stable." },
    { name: "detail", type: '"dock" | "none"', description: "Dock shows details under the timeline. None leaves them to the host, for example a pane next to a whole session. Defaults to dock." },
    { name: "selectedId / onSelect", type: "string | null / (id) => void", description: "Controlled selection. Omit to let the view keep it." },
  ],
  source: "Built on the Langfuse v2 observations data model. The sample session is redacted.",
} satisfies Example;



export const langfuseSession = {
  name: "Langfuse Session",
  href: "/examples/langfuse-session/",
  category: "Observe · Sessions",
  description: "A Langfuse session as a strip of turns and a list that opens each turn into its trace.",
  interaction:
    "The strip shows every turn in time order. Each block is as wide as the square root of its duration, red when the turn failed and amber when only some steps did, and long idle gaps collapse into a marker with the time between turns. Click a block or a row to open its trace in place. The first failing turn starts open. Click any step of any open turn and its details show in a pane on the right of the whole session, which stays in view while the turns scroll. With nothing selected the pane summarizes the session, and a failure listed there opens its turn and selects the step. Jump to failure selects the failing step, and With errors keeps only the turns with errors. Below 980px the pane goes away and each trace docks its details at the bottom.",
  parts: [
    { name: "SessionView", file: "_langfuse/session-view.tsx", description: "Holds which turns are open, the filter and the jump, and lays out the head, strip and turn list." },
    { name: "SessionHead", file: "_langfuse/session-head.tsx", description: "Session id, status and six totals. Duration also shows the idle time between turns." },
    { name: "SessionStrip", file: "_langfuse/session-strip.tsx", description: "One block per turn with idle gaps compressed." },
    { name: "SessionSummary", file: "_langfuse/session-summary.tsx", description: "What the right pane shows with no step selected: tokens, models, failures and the slowest steps of the whole session." },
    { name: "TurnRow", file: "_langfuse/turn-row.tsx", description: "A collapsible turn: number, name, offset, summary, tokens with cached share, duration and state." },
    { name: "Session model", file: "_langfuse/session-model.ts", description: "Turn states, the strip layout, the turn to open first and the one line summary." },
    { name: "TraceView", file: "_langfuse/trace-view.tsx", description: "The full trace of an open turn." },
  ],
  props: [
    { name: "session", type: "Session", description: "A session from toSession.", required: true },
    { name: "loadIo", type: "(node: TraceNode) => Promise<{ input?: string; output?: string }>", description: "Used for the step shown in the pane or the dock. Keep the function stable." },
    { name: "defaultOpenId", type: "string | null", description: "Trace id to open first. Defaults to the first failing turn, then the longest. Null opens none." },
    { name: "detail", type: '"side" | "dock"', description: "Where step details go. Side puts one pane on the right of the session. Dock keeps them under each trace. Side falls back to dock below 980px. Defaults to side." },
  ],
  source: "Built on the Langfuse v2 observations data model. The sample session is redacted.",
} satisfies Example;

export const delegateBoard = {
  name: "Delegate Board",
  href: "/examples/delegate-board/",
  category: "Agents · Delegation",
  description: "A pile of unassigned tasks next to a roster of agents with queues, rates and busy times. Hand work over by drag or keyboard, or let Auto deal it out.",
  preview: DelegateBoardPreview,
  interaction:
    "Drag a task onto an agent and the row previews the extra time and price before you drop. Queued chips move between agents or back to the pile. Focus a task and press Enter, arrows choose the agent, Enter again drops it, and the number keys hand it over at once. The running chip spins. Auto assigns every task to whoever frees up first, and the demo replays the hand-off on a loop.",
  parts: [
    { name: "DelegateBoard", file: "_delegate-board/delegate-board.tsx", description: "Card shell: title bar with the Auto switch, the unassigned pile, the agent roster, the drag ghost and the screen reader announcements." },
    { name: "Board model", file: "_delegate-board/board-model.ts", description: "Queue minutes, busy-until, queue spend, earliest-free pick, task moves and the drop preview math." },
    { name: "Board types", file: "_delegate-board/types.ts", description: "BoardTask, BoardAgent, BoardDrag and DropTarget." },
    { name: "useDelegateScript", file: "_delegate-board/use-delegate-script.ts", description: "Plays the demo loop: two task drops, a chip moved to a cheaper agent, Auto draining the pile, then reset." },
    { name: "delegate-board.css", file: "_delegate-board/delegate-board.css", description: "All colors and spacing as tokens on .db, with a dark theme and reduced-motion handling." },
  ],
  props: [
    { name: "tasks", type: "BoardTask[]", description: "Unassigned pile. Id, title, minutes, an optional estimate label and tool marks.", required: true },
    { name: "agents", type: "BoardAgent[]", description: "Roster: id, name, model, per-minute rate, an optional mark and the queued tasks. The first queued task renders as running.", required: true },
    { name: "now", type: "number", description: "Clock in milliseconds used for busy-until and drop preview times.", required: true },
    { name: "onAssign", type: "(taskId, to, from) => void", description: "Called on drop, keyboard hand-over or Auto. to is an agent id or \"pile\", from the previous agent id or null.", required: true },
    { name: "auto / onAutoChange", type: "boolean / (auto) => void", description: "Auto routes each pile task to the earliest-free agent. Omit to let the board keep it." },
    { name: "drag", type: "BoardDrag | null", description: "Scripted drag view: picked source, hover target and ghost. Real pointer drags are handled inside." },
    { name: "title / hint / autoHint", type: "string", description: "Header text. hint shows while Auto is off, autoHint while it is on." },
    { name: "queueLimit", type: "number", description: "Chips shown per agent before the rest fold into a +N pile tip. Defaults to 4." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference delegation card. Colors and spacing are the reference values.",
} satisfies Example;

export const agentTrail = {
  name: "Agent Trail",
  href: "/examples/agent-trail/",
  category: "Agents · Steps",
  description: "A vertical run of steps an agent walks through, each with a mark, tool logo, live status and clock. Running steps unfold substeps on a sparking connector, and gate steps pause for an approval.",
  preview: AgentTrailPreview,
  interaction:
    "The running step opens on its own and shows its substeps, with a spark travelling the connector to the live one. Press a step row to fold or unfold its substeps; past six, they fold around the running one into +N rows. When a gate step is reached it pauses as Needs you – press it to open the ask panel, Enter on a button resolves it and Esc closes the panel. Rows announce state changes to screen readers.",
  parts: [
    { name: "AgentTrail", file: "_agent-trail/agent-trail.tsx", description: "Card shell: head with task, agent pill and done count, the step rows with marks, wires, spark, substeps, ask panel and announcements." },
    { name: "Trail model", file: "_agent-trail/trail-model.ts", description: "Duration and meta text per state, the running substep index and the fold window for long substep lists." },
    { name: "Trail types", file: "_agent-trail/types.ts", description: "TrailStep, TrailSub, TrailState and the label table." },
    { name: "useTrailScript", file: "_agent-trail/use-trail-script.ts", description: "Plays the demo loop: substeps advance, steps complete, the gate pauses and the run resets." },
    { name: "agent-trail.css", file: "_agent-trail/agent-trail.css", description: "All colors and spacing as tokens on .at, with a dark theme and reduced-motion handling." },
  ],
  props: [
    { name: "steps", type: "TrailStep[]", description: "Id, title, state, optional duration, status, startedAt, gate, ask, tool and substeps.", required: true },
    { name: "title", type: "string", description: "Task name in the head. Leave out for no header." },
    { name: "agent", type: "{ name, logo? }", description: "Agent pill next to the title." },
    { name: "expanded / onExpandedChange", type: "string[] / (ids) => void", description: "Controlled set of steps with open substeps. Uncontrolled, the running step opens itself." },
    { name: "onApprove / onDecline", type: "(step) => void", description: "Resolvers for waiting gate steps. Without them the ask panel stays inert." },
    { name: "labels", type: "Partial<TrailLabels>", description: "Overrides for every string the card renders." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference step trail. Colors and spacing are the reference values.",
} satisfies Example;

export const runningNow = {
  name: "Running Now",
  href: "/examples/running-now/",
  category: "Agents · Status",
  description:
    "A live status of background agent tasks for a header or sidebar – one quiet pill, \"3 running · 2 need you\"; open it for the tasks with a filling ring, the step each is on and its steps, Pause and Resume, and Open on the ones that wait for you.",
  preview: RunningNowPreview,
  interaction:
    "The pill counts running and needs-you tasks; press it to open the panel. Steps tick forward on their own and announce to screen readers. Pause a running row to freeze it, Resume to let it go again; Open on a needs-you row clears it back to running. Enter opens the panel and focuses the first row, arrows rove the rows, Esc and tabbing away close it.",
  parts: [
    { name: "RunningNow", file: "_running-now/running-now.tsx", description: "Pill trigger and dialog panel: count parts with swapping numbers, task rows with pie marks, step text, pause/resume/open actions and announcements." },
    { name: "Now model", file: "_running-now/now-model.ts", description: "Counts, pie fraction, mark color, step and aria text per state, and the trigger summary/plural logic." },
    { name: "Now types", file: "_running-now/types.ts", description: "NowTask, NowState and the label table." },
    { name: "useNowScript", file: "_running-now/use-now-script.ts", description: "Plays the demo loop: steps advance, tasks complete, one goes needs-you and the run resets." },
    { name: "running-now.css", file: "_running-now/running-now.css", description: "All colors and spacing as tokens on .rn, with a dark theme, RTL, touch and reduced-motion handling." },
  ],
  props: [
    { name: "tasks", type: "NowTask[]", description: "Id, title, state, step, done and total per task.", required: true },
    { name: "open / defaultOpen / onOpenChange", type: "boolean / (open) => void", description: "Controlled or uncontrolled panel state." },
    { name: "onPause / onResume / onOpen", type: "(id) => void", description: "Row actions. Without a handler the button hides." },
    { name: "onOpenAll", type: "() => void", description: "Footer Open Tasks button." },
    { name: "align", type: '"start" | "end"', description: "Which edge of the trigger the panel aligns to. Defaults to end." },
    { name: "labels", type: "Partial<NowLabels>", description: "Overrides for every string the component renders." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference status pill. Colors and spacing are the reference values.",
} satisfies Example;

export const commandMenu = {
  name: "Command Menu",
  href: "/examples/command-menu/",
  category: "Agents · Menu",
  description:
    "A command menu for steering the agent: a search field over grouped commands with app marks and shortcut chips. Typing filters the list and offers an ask-the-agent row; Enter runs a command and the footer confirms.",
  preview: CommandMenuPreview,
  interaction:
    "Type to filter – matches highlight and an \"Ask the agent about …\" row leads the results. Arrows move the lit row with wrap-around, Tab and Shift+Tab jump between sections, Home and End go to the edges, and the list keeps the pick in view. Enter or a click runs the command: the row pops, the footer swaps to a done line for a beat and the list height breathes to fit. Esc clears the query. The demo loops typing, section jumps and runs; Replay restarts it.",
  parts: [
    { name: "CommandMenu", file: "_command-menu/command-menu.tsx", description: "Search label, listbox with the sliding selection pill, grouped option rows with marks, hints and kbd chips, and the footer with tips and the done line." },
    { name: "Menu model", file: "_command-menu/menu-model.ts", description: "Filtering, the injected ask row, flat option order, arrow/Tab/Home/End key targets and the mark segment splitter." },
    { name: "Menu types", file: "_command-menu/types.ts", description: "CommandItem, CommandGroup and MenuLabels with the default strings." },
    { name: "useCommandMenuScript", file: "_command-menu/use-command-menu-script.ts", description: "Plays the demo loop: arrows, a typed query, a run, section jumps, another run, then reset. Also powers Replay." },
    { name: "command-menu.css", file: "_command-menu/command-menu.css", description: "All colors and spacing as tokens on .cm, with a dark theme, a <480px container collapse, touch and reduced-motion handling." },
  ],
  props: [
    { name: "groups", type: "CommandGroup[]", description: "Labeled sections of commands: id, name, optional hint, keys, keywords, logo or icon and done text.", required: true },
    { name: "query / onQueryChange", type: "string / (q) => void", description: "Controlled search text. Uncontrolled, typing filters in place." },
    { name: "active / onActiveChange", type: "string / (key) => void", description: "Controlled selected option key. Uncontrolled, the first option stays lit and arrows or hover move it." },
    { name: "onRun", type: "(item) => void", description: "Called on Enter or click. Without ran/done the menu flashes the row and shows item.done in the footer." },
    { name: "ran / done", type: "string / string", description: "Controlled pop-animation key and footer line. The demo drives both." },
    { name: "askIcon", type: "ReactNode", description: 'Mark on the injected "Ask the agent about …" row.' },
    { name: "labels / placeholder", type: "Partial<MenuLabels> / string", description: "Overrides for every string the menu renders." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference command menu. Colors and spacing are the reference values.",
} satisfies Example;

export const agentCheckpoints = {
  name: "Agent Checkpoints",
  href: "/examples/agent-checkpoints/",
  category: "Agents · Checkpoints",
  description: "Checkpoints an agent run saves down a rail, with the cost of each. A failing one rewinds the run: the rail forks to a new lane and the next checkpoint carries an attempt chip.",
  preview: AgentCheckpointsPreview,
  interaction:
    "Checkpoints appear one by one down the rail. When the run hits a failing test it rewinds itself: the failed row turns Stopped, a fork branches to a new lane and the next checkpoint carries an Attempt 2 chip. Hover a row to rewind it yourself, or focus a row and press Enter; Arrow keys move between rows.",
  parts: [
    { name: "AgentCheckpoints", file: "_agent-checkpoints/agent-checkpoints.tsx", description: "Card shell: head with task and sum, the SVG rail with live segments and fork curves, rows with marks, meta, Rewind button and keyboard nav." },
    { name: "Checkpoint model", file: "_agent-checkpoints/checkpoint-model.ts", description: "Lane assignment, live-set and rail geometry, aria labels and the checkpoints/attempts/cost sum." },
    { name: "Checkpoint types", file: "_agent-checkpoints/types.ts", description: "Checkpoint, CpDraft, CpStatus and the label table." },
    { name: "useCheckpointsScript", file: "_agent-checkpoints/use-checkpoints-script.ts", description: "Plays the demo loop: checkpoints land, the failed one rewinds onto a fork and the run resets." },
    { name: "agent-checkpoints.css", file: "_agent-checkpoints/agent-checkpoints.css", description: "All colors and spacing as tokens on .ac, with a dark theme and reduced-motion handling." },
  ],
  props: [
    { name: "checkpoints", type: "Checkpoint[]", description: "Id, title, status (running/done/failed/stopped), optional icon, files, time, cost, forkOf and attempt.", required: true },
    { name: "task", type: "string", description: "Task name in the head, truncates with ellipsis." },
    { name: "title", type: "string", description: 'Header label, defaults to "Checkpoints".' },
    { name: "onRewind", type: "(checkpoint) => void", description: "Called when a row is rewound via its Rewind button or Enter." },
    { name: "labels", type: "Partial<CpLabels>", description: "Override any UI string; attempt supports the {n} placeholder." },
  ],
  source: "Recreated from the behavior of a reference checkpoint rail. Colors and spacing are the reference values.",
} satisfies Example;

export const modelMenu = {
  name: "Model Menu",
  href: "/examples/model-menu/",
  category: "Composer · Settings",
  description: "A model menu for a chat composer: rows with speed, quality and cost bars on hover, an extended-thinking switch that unfolds effort, and a tray rolling the first-token time and price.",
  preview: ModelMenuPreview,
  interaction:
    "The demo loops on its own: it opens, points at models so their bars fill, turns on extended thinking to unfold the effort picker, then picks one. You can drive it too: hover a row for its bars, ↑↓ and ↵ to pick, Esc or click away to close.",
  parts: [
    { name: "ModelMenu", file: "_model-menu/model-menu.tsx", description: "Trigger with name swap and thinking flag, the dialog card: listbox rows with 5-seg meters, switches, the fold with the effort radiogroup and sliding thumb, and the rolling caption." },
    { name: "Menu model", file: "_model-menu/menu-model.ts", description: "Lit-model stats, aria labels, spoken captions and list/effort movement math." },
    { name: "Menu types", file: "_model-menu/types.ts", description: "MenuEffort, ModelStats, MenuModel and the label table." },
    { name: "useModelMenuScript", file: "_model-menu/use-model-menu-script.ts", description: "Plays the demo loop through the component's controlled props; user input dispatches into the same reducer." },
    { name: "model-menu.css", file: "_model-menu/model-menu.css", description: "All colors and spacing as tokens on .mm, with a dark theme, container query and reduced-motion handling." },
  ],
  props: [
    { name: "models", type: "MenuModel[]", description: "Rows: id, name, tagline, optional glyph; optional stats (speed/quality/cost 0–5, price, ttfb per effort). Stats-less rows show 'Varies'.", required: true },
    { name: "value / open / thinking / effort / web (+ defaults)", type: "string / boolean / boolean / MenuEffort / boolean", description: "Each is controlled or starts from its default prop; matching onChange callbacks fire for each." },
    { name: "active / pointing", type: "string | null / boolean", description: "Pointer-highlight state; control both to script hovers (onActiveChange / onPointingChange)." },
    { name: "side / align", type: '"top" | "bottom" / "start" | "end"', description: "Popover placement around the trigger." },
    { name: "labels", type: "Partial<MmLabels>", description: "Overrides for every string the menu renders." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference model menu. Colors and spacing are the reference values.",
} satisfies Example;

export const thinkingState = {
  name: "Thinking State",
  href: "/examples/thinking-state/",
  category: "Chat · Status",
  description: "An AI working panel with a live timer, searched sources and thinking steps that appear one by one.",
  preview: ThinkingStatePreview,
  interaction:
    "Steps appear one at a time beside a shimmering title and live timer; source chips pop in and extra sources hide behind +N more. Hover or tab through sources for tooltips, press the header or Enter/Space to fold only the steps, and when finished the mark settles, the header becomes Worked for Ns and a check row appears. With loop it restarts after four seconds unless the sources were expanded.",
  parts: [
    { name: "ThinkingState", file: "_thinking-state/thinking-state.tsx", description: "Playback, live timer, collapsible header, timeline rows, source chips, tooltips, overflow control and looping." },
    { name: "Think model", file: "_thinking-state/think-model.ts", description: "Step normalization, exact pause and chip-stagger timing, elapsed-time formatting and restart fingerprints." },
    { name: "Thinking types", file: "_thinking-state/types.ts", description: "ThinkingStep and ThinkingSource types." },
    { name: "useThinkingScript", file: "_thinking-state/use-thinking-script.ts", description: "Replay-run state for the demo." },
    { name: "thinking-state.css", file: "_thinking-state/thinking-state.css", description: "Reference colors and spacing as tokens on .tk, with dark theme, container query, touch sizing and reduced-motion handling." },
  ],
  props: [
    { name: "steps", type: "ThinkingStep[]", description: "Search and thinking steps revealed in order. Sources can link out and show tooltips; moreSources hide behind a +N more chip.", required: true },
    { name: "doneLabel", type: "string", description: "Label of the final row. Defaults to \"Finished thinking\"." },
    { name: "stepMs", type: "number", description: "Pause between two steps, in milliseconds. Defaults to 1300." },
    { name: "loop", type: "boolean", description: "Starts over four seconds after finishing." },
    { name: "collapseOnDone", type: "boolean", description: "Folds the steps away once finished while keeping the header visible." },
    { name: "onDone", type: "(seconds: number) => void", description: "Called once all steps are done, with the rounded elapsed seconds." },
    { name: "className", type: "string", description: "Extra class on the root." },
  ],
  source: "Recreated from the behavior of a reference thinking-state panel. Colors and spacing are the reference values.",
} satisfies Example;

export const integrationBeam = {
  name: "Integration Beam",
  href: "/examples/integration-beam/",
  category: "Illustrations · Scenes",
  description: "Your product between the tools it connects – light pulses flow along curved beams, hover to focus a tool, click to pause it.",
  preview: IntegrationBeamPreview,
  interaction:
    "Pulses leave the connected left tools 280 ms apart, ride their beams for 1.5 s and, as they land, the hub glows and the wave continues out to the right tools; the chip under the hub slides between Syncing… and N connected. Hover or tab to a tool to bring its beam forward and show its name; click or Enter/Space pauses it (dashed beam, gray tile) and announces the new count. Below 460 px of container width the senders stack above the hub with vertical beams.",
  parts: [
    { name: "IntegrationBeam", file: "_integration-beam/integration-beam.tsx", description: "Scene shell: measured SVG beam layer with per-beam gradient pulses, tool tiles with rings and tooltips, the dark hub tile with status chip, and the live-region announcements." },
    { name: "Beam model", file: "_integration-beam/beam-model.ts", description: "Wave timing constants, cubic beam geometry and morphing, pulse/flash easings and label templating." },
    { name: "Beam types", file: "_integration-beam/types.ts", description: "BeamTool, BeamCenter and the label table." },
    { name: "integration-beam.css", file: "_integration-beam/integration-beam.css", description: "All colors and spacing as tokens on .ib, with a dark theme, container query for the stacked layout and reduced-motion handling." },
  ],
  props: [
    { name: "left", type: "BeamTool[]", description: "Tools that send data in, on the left or above the hub on narrow widths. Logo fills a 28 × 28 box.", required: true },
    { name: "right", type: "BeamTool[]", description: "Tools that receive data, on the right or below the hub on narrow widths.", required: true },
    { name: "center", type: "{ name, logo? }", description: "Your product on the dark hub tile. The logo is drawn white into a 36 × 36 box (currentColor); a neutral rings mark when left out." },
    { name: "label", type: "string", description: "Accessible name of the scene. Defaults to '{center} connected to {tool names}'." },
    { name: "labels", type: "Partial<IbLabels>", description: "Overrides for every string the scene renders." },
    { name: "className", type: "string", description: "Extra class on the root, e.g. for width or margins." },
  ],
  source: "Recreated from the behavior of a reference integration scene. Colors and spacing are the reference values.",
} satisfies Example;

export const sessionDesk = {
  name: "Session Desk",
  href: "/examples/session-desk/",
  category: "Agent · Workspace",
  description: "A desktop workspace with session history, file edits and test results.",
  interaction: "Select a session or expand its tool records. Use New to try the local composer, and the session menu to pin, rename or archive a conversation.",
} satisfies Example;

export const pixelJournal = {
  name: "Pixel Journal",
  href: "/examples/pixel-journal/",
  category: "Agent · Resources",
  description: "A keyboard-driven article index with animated pixel illustrations.",
  interaction: "Hover a row to animate its icon. Select a topic, press S to search or R to show five more articles. Open the featured guide to read, follow its section tree or copy a code example. Press H to return home.",
} satisfies Example;

export const resourceAtlas = {
  name: "Resource Atlas",
  href: "/examples/resource-atlas/",
  category: "Agent · Resources",
  description: "A searchable canvas of illustrated resource cards.",
  interaction: "Expand the canvas and drag to explore. Press Command or Control + K to search, use the arrow keys to select a result, and Escape to return.",
} satisfies Example;

export const examples: Example[] = [
  promptComposer, promptComposerLine, promptHistory, chatComposer, promptInput, permissionPicker, modelPicker, modelMenu, effortPicker, contextUsage, topTray, bottomTray, directoryPicker, repoBranchPicker, queueSteer, upgradeGate, composerStates,
  chatMessage, reasoning, toolSteps, approvals, askQuestion, activityCards, workLog, thinkingIndicator, suggestions, thinkingState,
  agentMessage, markdownRenderer, documentMarkdown, articleList, smoothStreaming, shimmerText, shadowScroll, shadowExpand, messageActions, thinkingBlock, toolOutput, plan, webSearch,
  subagentSwarm, agentTree, agentCrew, delegateBoard, agentHandoff, handoffRelay, liveSession, dailyBriefing, agentWorkbench, agentMonitor, fallbackChain, fanOutGrid, runningNow, agentTrail, agentCheckpoints, memoryGraph, flowBuilder, commandMenu, agentFindings, reviewCenter, resourceAtlas, pixelJournal, sessionDesk,
  runTimeline, traceWaterfall, langfuseTrace, langfuseSession, contextWindow,
  integrationBeam, fileLibrary,
];

export const exampleFamily = (item: Example) => item.category.split(" · ")[0];

export const exampleGroups = Array.from(new Set(examples.map(exampleFamily)), (label) => ({
  label,
  items: examples.filter((item) => exampleFamily(item) === label),
}));

export const activeExample = (path: string) => examples.find((item) => `${path.replace(/\/$/, "")}/`.startsWith(item.href));
