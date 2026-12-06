import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const [id, address, space, tab] = process.argv.slice(2);
if (!/^[a-z][a-z0-9-]*$/.test(id ?? "") || !/^\d+$/.test(space ?? "") || !/^p\d+$/.test(tab ?? "")) {
  throw new Error("Usage: node scripts/import-model-overview.mjs <id> <page-url> <ego-space-id> <page-label>");
}
const source = new URL(address);
source.hash = "";
source.search = "";
const markdown = `${source.href}.md`;
execFileSync(process.execPath, [fileURLToPath(new URL("./import-document.mjs", import.meta.url)), id, markdown], { stdio: "inherit" });
const response = await fetch(markdown);
if (!response.ok) throw new Error(`HTTP ${response.status}: ${markdown}`);
const icons = Object.fromEntries(Array.from((await response.text()).matchAll(/<Card title="([^"]+)" icon="([^"]+)"/g), ([, title, icon]) => [title, icon]));

function collect(icons) {
  const root = document.querySelector("article .docs-prose");
  const header = root.querySelector("header");
  const table = root.querySelector("table");
  const spec = root.querySelector("dd [role=button]").closest(".prose-block");
  const text = (el) => el.innerText.replace(/[\uE000-\uF8FF]/gu, "").trim();
  const link = (a) => ({ text: text(a), href: a.href, external: a.target === "_blank" });
  const title = (el) => text(el.closest(".prose-block").previousElementSibling);
  const value = (el) => {
    const a = el.matches("a") ? el : el.querySelector("a");
    return { text: text(el), href: a?.href, code: !!el.querySelector("code"), copy: !!el.querySelector('[role="button"]') };
  };
  const panels = [...spec.querySelectorAll("h3")].map((heading) => {
    const panel = heading.parentElement;
    const footer = panel.querySelector("p a");
    return {
      title: text(heading), footer: footer ? link(footer) : undefined,
      rows: [...panel.querySelectorAll("dl > div")].map((row) => {
        const dd = row.querySelector("dd"), list = dd.querySelector(":scope > .inline-flex");
        return { label: value(row.querySelector("dt")), values: list ? [...list.children].map(value) : [value(dd)] };
      }),
    };
  });
  const badge = text(header.querySelector("h1 [data-cds=Badge]"));
  return {
    hero: {
      title: text(header.querySelector("h1")).slice(0, -badge.length).replace(/\s+/g, " ").trim(), badge,
      tagline: text(header.querySelector("h1 + p")), id: text(header.querySelector('button[aria-label^="复制模型 ID"]')),
      image: header.querySelector("img").src.split("?")[0], source: location.origin + location.pathname,
      links: [...header.querySelectorAll("a")].map(link), metrics: [...header.querySelectorAll("dl > div")].map((el) => ({
        label: text(el.querySelector("dt")), value: text(el.querySelector("dd span")), unit: text(el.querySelector("dd span:last-child")),
      })),
    },
    comparison: {
      title: title(table), headers: [...table.tHead.rows[0].cells].map(text),
      rows: [...table.tBodies[0].rows].map((row) => {
        const [name, badge] = text(row.cells[0]).split("\n");
        return { name, badge, href: row.cells[0].querySelector("a")?.href, values: [...row.cells].slice(1).map(text) };
      }),
    },
    specs: { title: title(spec), panels },
    groups: [...root.querySelectorAll("h2")].filter((h) => h.nextElementSibling?.querySelector('[data-cds="CardLink"]')).map((h) => ({
      title: text(h), cards: [...h.nextElementSibling.querySelectorAll('[data-cds="Card"]')].map((el) => {
        const card = link(el.querySelector('[data-cds="CardLink"]'));
        return { ...card, icon: icons[card.text], description: text(el.querySelector("p")) };
      }),
    })),
  };
}

const output = fileURLToPath(new URL(`../app/examples/document-markdown/originals/${id}.overview.json`, import.meta.url));
execFileSync("ego-browser", ["nodejs"], { stdio: ["pipe", "inherit", "inherit"], input: `
const t = await taskSpace(${Number(space)}), p = t.page(${JSON.stringify(tab)});
const data = await p.evaluate(${collect.toString()}, ${JSON.stringify(icons)});
if (data.hero.source !== ${JSON.stringify(source.href)}) throw new Error('Open the requested overview in this tab first');
data.comparison.tips = [];
for (let i = 1; i < data.comparison.headers.length; i++) {
  await p.click('th button >> nth=' + (i - 1), { label: 'Read column explanation' });
  await p.waitForFunction(() => !!document.querySelector('[role=dialog]'));
  data.comparison.tips.push({ text: await p.evaluate(() => document.querySelector('[role=dialog]').innerText) });
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => !document.querySelector('[role=dialog]'));
}
await p.click('header button[aria-label="更多选项"] >> nth=0', { label: 'Inspect page links' });
const receipt = await p.click('loc=role:menuitem[name="Chat in Claude.ai"]', { label: 'Read chat destination' });
const popup = t.page(receipt.popups[0].label);
try {
  await popup.waitForFunction(() => location.protocol === 'https:');
  const url = new URL(await popup.url());
  data.hero.chat = new URL(url.searchParams.get('returnTo') || url.href, url.origin).href;
} finally { await popup.close(); }
await (await import('node:fs/promises')).writeFile(${JSON.stringify(output)}, JSON.stringify(data, null, 2) + '\\n');
` });
