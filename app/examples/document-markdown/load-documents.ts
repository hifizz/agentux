import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { articles } from "./articles";

export function loadDocuments() {
  return articles.map((article) => {
    const path = join(process.cwd(), "app/examples/document-markdown/originals", article.id + ".md");
    return existsSync(path) ? { ...article, body: readFileSync(path, "utf8") } : article;
  });
}
