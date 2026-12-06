import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExamplePage from "@/components/examples/ExamplePage";
import { articleList } from "@/lib/components";
import { DocumentPaper, DocumentText } from "../../document-markdown/document-markdown";
import { articleHref, listHref, sections, topic } from "../topics";
import "../article-list.css";

const entries = sections.flatMap((section) => section.articles.map((article) => ({ ...article, section: section.title })));

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = entries.find((item) => item.slug === slug);
  return { title: entry?.title, description: entry?.description };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const index = entries.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const { title, description, body, section } = entries[index];
  const previous = entries[index - 1];
  const next = entries[index + 1];

  return (
    <ExamplePage item={articleList}>
      <div className="dm-stage" lang="zh-CN">
        <DocumentPaper id={slug}>
          <nav className="dm-eyebrow al-crumb" aria-label="面包屑">
            <Link href={listHref}>{topic.title}</Link>　›　{section}
          </nav>
          <DocumentText>{`# ${title}\n\n${description}\n\n${body}`}</DocumentText>
          <nav className="al-pager" aria-label="相邻文章">
            {previous && <Link href={articleHref(previous.slug)} rel="prev">← {previous.title}</Link>}
            {next && <Link href={articleHref(next.slug)} rel="next">{next.title} →</Link>}
          </nav>
        </DocumentPaper>
      </div>
    </ExamplePage>
  );
}
