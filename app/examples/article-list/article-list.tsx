import { useId } from "react";
import Link from "next/link";
import "../document-markdown/document-markdown.css";
import "./article-list.css";

export type ArticleListItem = {
  href: string;
  title: string;
};

export function ArticleList({ title, items }: { title: string; items: ArticleListItem[] }) {
  const heading = useId();
  return (
    <section className="dm-paper al-list" aria-labelledby={heading}>
      <h2 id={heading} className="al-heading">{title}</h2>
      <div className="al-rows">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="al-row">
            {item.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
