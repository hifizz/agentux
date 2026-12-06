import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { articles } from "./articles";
import type { OverviewArticle } from "./model-overview/types";

export function loadDocuments(includeLayouts = false): OverviewArticle[] {
  const directory = join(process.cwd(), "app/examples/document-markdown/originals");
  if (!existsSync(directory)) return articles;
  const documents = new Map<string, OverviewArticle>(articles.map((article) => [article.id, article]));
  for (const file of readdirSync(directory).sort()) {
    if (!/^[a-z][a-z0-9-]*\.md$/.test(file)) continue;
    const id = file.slice(0, -3);
    const body = readFileSync(join(directory, file), "utf8");
    const title = documents.get(id)?.title ?? body.match(/^# (.+)/)?.[1];
    if (!title) throw new Error(`Missing document title: ${file}`);
    const layout = join(directory, id + ".overview.json");
    const overview = includeLayouts && existsSync(layout) ? JSON.parse(readFileSync(layout, "utf8")) : undefined;
    documents.set(id, { id, title, body, overview });
  }
  return Array.from(documents.values());
}
