export function DocumentMarkdownPreview() {
  return (
    <div aria-hidden="true" className="w-4/5 max-w-80 rounded-xl border border-black/10 bg-white p-5 text-black/60 dark:border-white/5 dark:bg-[#191919] dark:text-white/60">
      <p className="mb-2 text-[10px]">开发指南　›　对话管理</p>
      <p className="font-serif text-lg text-black/90 dark:text-white/90">对话的上下文窗口</p>
      <p className="mt-2 text-xs leading-5">每次请求都会带上必要的历史记录。</p>
      <p className="mt-3 rounded-lg bg-black/5 px-3 py-2 text-xs dark:bg-white/5">为新回答预留空间。</p>
    </div>
  );
}
