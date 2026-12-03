import { mkdir, writeFile } from "node:fs/promises";

const [id, address] = process.argv.slice(2);
if (!/^[a-z][a-z0-9-]*$/.test(id ?? "") || !address) throw new Error("Usage: node scripts/import-document.mjs <document-id> <markdown-url>");
const response = await fetch(address);
if (!response.ok) throw new Error(`HTTP ${response.status}: ${address}`);
const source = (await response.text()).replaceAll("\r\n", "\n");
const front = /^---\n([\s\S]+?)\n---\n/.exec(source);
const field = (name) => front?.[1].match(new RegExp(`^${name}: (.+)$`, "m"))?.[1];
const title = field("title");
if (!title) throw new Error("Missing Markdown title");

const lines = [`# ${title}`, "", field("description") ?? "", ""];
const stack = [];
let fence = "";
for (const original of source.slice(front[0].length).split("\n")) {
  const tag = !fence && original.trim().match(/^<(\/?)(AccordionGroup|Accordion|CodeGroupItem|CodeGroup|Frame|Tip|Warning|Note|Steps|Step|CardGroup|Card)\b([^>]*)>$/);
  if (tag) {
    const [, closing, name, attrs] = tag;
    if (closing) {
      if (stack.pop()?.name !== name) throw new Error(`Mismatched closing tag: ${name}`);
    } else {
      const label = attrs.match(/\b(?:title|language)="([^"]+)"/)?.[1];
      const href = attrs.match(/\bhref="([^"]+)"/)?.[1];
      if (label) lines.push("", `### ${href ? `[${label}](${href})` : label}`);
      const note = ["Tip", "Warning", "Note"].includes(name);
      if (note) lines.push("", "> [!NOTE]");
      stack.push({ name, note });
    }
    if (!stack.at(-1)?.note) lines.push("");
    continue;
  }
  let line = original.replace(new RegExp(`^ {0,${2 * stack.length}}`), "");
  const marker = line.match(/^\s*(`{3,}|~{3,})/);
  if (marker) {
    if (!fence) {
      fence = marker[1];
      const label = line.trim().slice(fence.length).split(/\s+/).slice(1).join(" ");
      if (label && stack.some((tag) => tag.name === "CodeGroup")) lines.push(`**${label}**`, "");
    } else if (line.trim() === fence) fence = "";
  } else if (!fence) {
    if (stack.at(-1)?.name === "Frame") line = line.replace(/^!\[(.+)\]\((https?:\/\/[^)]+)\)$/, "[查看原图：$1]($2)");
    line = line.replaceAll(/<sup>([12])<\/sup>/g, (_, digit) => digit === "1" ? "¹" : "²").replaceAll(/<\/?sup>/g, "").replaceAll(/<br\s*\/?>/g, " ");
  }
  lines.push(stack.some((tag) => tag.note) ? `> ${line}` : line);
}
if (stack.length || fence) throw new Error("Unclosed document block");
lines.push("", `[查看原文](${field("url") ?? address})`, "");
const directory = new URL("../app/examples/document-markdown/originals/", import.meta.url);
await mkdir(directory, { recursive: true });
await writeFile(new URL(`${id}.md`, directory), lines.join("\n"));
console.log(`${id}: ${title}, ${source.length} source characters`);
