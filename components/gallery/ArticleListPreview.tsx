const rows = ["主循环", "改文件的工具", "上下文压缩"];

export function ArticleListPreview() {
  return (
    <div aria-hidden="true" className="w-4/5 max-w-80 rounded-xl border border-black/10 bg-white p-5 text-black/60 dark:border-white/5 dark:bg-[#191919] dark:text-white/60">
      <p className="mb-2 font-serif text-sm text-black/90 dark:text-white/90">内核与模型</p>
      <div className="divide-y divide-black/10 rounded-lg border border-black/10 text-xs dark:divide-white/5 dark:border-white/5">
        {rows.map((title) => (
          <div key={title} className="px-3 py-2 text-black/75 dark:text-white/75">{title}</div>
        ))}
      </div>
    </div>
  );
}
