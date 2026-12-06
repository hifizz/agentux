import { ArticleList } from "./article-list";
import { articleHref, sections, topic } from "./topics";

export default function Demo() {
  return (
    <div className="dm-stage" lang="zh-CN">
      <header className="dm-paper al-intro">
        <div className="dm-prose">
          <h1>{topic.title}</h1>
          <p>{topic.intro}</p>
        </div>
      </header>
      {sections.map((section) => (
        <ArticleList
          key={section.title}
          title={section.title}
          items={section.articles.map(({ slug, title }) => ({ href: articleHref(slug), title }))}
        />
      ))}
    </div>
  );
}
