import { File, FolderClosed } from "lucide-react";
import { FigmaMark } from "../_shared/ui/icons";

function Mark({ file }: { file: string }) {
  if (file.endsWith("/")) return <FolderClosed size={14} color="#479ed9" fill="#78c9fa" aria-hidden />;
  if (file.endsWith(".fig")) return <FigmaMark width={14} height={14} />;
  if (file.endsWith(".pdf")) return <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden><rect x="1" y="1" width="14" height="14" rx="3" fill="#c71b0a"/><path d="M4 11q3-3 4-8-1 4 4 6-6-1-8 2Z" fill="none" stroke="white" strokeWidth=".85" strokeLinejoin="round"/></svg>;
  const app = file.endsWith(".docx") ? "W" : file.endsWith(".xlsx") ? "X" : file.endsWith(".pptx") ? "P" : null;
  return app ? <span className="ph-office" data-app={app}><b>{app}</b></span> : <File size={14} />;
}

export function FileTag({ files }: { files: string[] }) {
  const name = files[0]?.replace(/\/$/, "");
  if (!name) return null;
  const split = name.lastIndexOf(".");
  return <span className="ph-tag" title={files.join("\n")}>
    <span className="ph-icons">{files.slice(0, 3).map(file => <Mark key={file} file={file} />)}</span>
    <span className="ph-name"><span>{split < 1 ? name : name.slice(0, split)}</span>{split < 1 ? "" : name.slice(split)}</span>
    {files.length > 1 && <span className="ph-extra">+{files.length - 1}</span>}
  </span>;
}
