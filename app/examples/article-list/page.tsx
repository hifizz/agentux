import type { Metadata } from "next";
import ExamplePage from "@/components/examples/ExamplePage";
import { articleList } from "@/lib/components";
import Demo from "./demo";

export const metadata: Metadata = { title: articleList.name, description: articleList.description };

export default function ArticleListPage() {
  return <ExamplePage item={articleList}><Demo /></ExamplePage>;
}
