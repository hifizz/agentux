import { PixelMascot } from "../glyphs";
import { canonical } from "./guide";

const columns = [
  { name: "Resources", links: [["Claude Academy", "https://www.anthropic.com/learn"], ["Claude Code", "https://claude.com/product/claude-code"], ["Community", "https://claude.com/community"], ["Console", "https://console.anthropic.com"], ["Developer docs", "https://code.claude.com/docs"]] },
  { name: "Connect", links: [["Discord", "https://www.anthropic.com/discord"], ["Meetups", "https://luma.com/claudecommunity"], ["Reddit", "https://www.reddit.com/r/ClaudeAI/"], ["X.com", "https://x.com/ClaudeDevs"]] },
];

export function ReaderFooter() {
  return <footer className="jr-footer"><div className="jr-footer-links">
    <div className="jr-signature"><a href="../../">claude.dev</a><small>Pixel Journal · reading demo</small><a href={canonical}>Read the original guide ↗</a></div>
    {columns.map(c => <div key={c.name}><h2>{c.name}</h2>{c.links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}</div>)}
    <div className="jr-letter"><h2>Get the newsletter</h2><p>Product updates, how-tos, and community spotlights.</p><a href={canonical + "#:~:text=GET%20THE%20NEWSLETTER"}>Subscribe on the original site ↗</a></div>
  </div><div className="jr-sky" aria-hidden="true"><svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice"><defs>
    <pattern id="jr-dots" width="7" height="7" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="2.5" height="2.5" fill="currentColor"/></pattern>
    <mask id="jr-crescent"><circle cx="164" cy="166" r="65" fill="white"/><circle cx="189" cy="158" r="62" fill="black"/></mask>
  </defs><g fill="currentColor">{Array.from({length:250},(_,i)=>{
    const x = ((i*7919+1249)*(i+31))%1201, y = ((i*3083+373)*(i+13))%563;
    return <rect key={i} x={x} y={y} width={i%11===0?3:1.5} height={i%11===0?3:1.5} opacity={.2+(i%7)/12}/>;
  })}</g><rect width="320" height="320" fill="url(#jr-dots)" mask="url(#jr-crescent)"/><g fill="url(#jr-dots)"><ellipse cx="974" cy="486" rx="91" ry="67"/><ellipse cx="974" cy="486" rx="153" ry="24" transform="rotate(21 974 486)"/></g></svg><div className="jr-astronaut"><PixelMascot/></div></div></footer>;
}
