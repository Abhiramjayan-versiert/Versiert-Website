import { Fragment } from "react";

/**
 * A small, safe Markdown renderer for articles and legal pages: headings (##, ###), paragraphs, lists (-, 1.),
 * quotes (>), **bold**, *italic* and [links](https://…). No raw HTML is ever rendered.
 */
function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(((?:https?:\/\/|\/|mailto:)[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>);
    else {
      const external = /^https?:/.test(m[4]!);
      out.push(
        <a key={k} href={m[4]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[3]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text, className = "prose-v" }: { text: string | null | undefined; className?: string }) {
  if (!text) return null;
  const blocks: React.ReactNode[] = [];
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (para.length) blocks.push(<p key={`p${blocks.length}`}>{inline(para.join(" "), `p${blocks.length}`)}</p>);
    para = [];
    if (list) {
      const L = list.ordered ? "ol" : "ul";
      const k = `l${blocks.length}`;
      blocks.push(
        <L key={k}>
          {list.items.map((it, i) => (
            <li key={i}>{inline(it, `${k}-${i}`)}</li>
          ))}
        </L>
      );
      list = null;
    }
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    let m: RegExpMatchArray | null;
    if (!line.trim()) {
      flush();
    } else if ((m = line.match(/^(#{2,3})\s+(.*)$/))) {
      flush();
      const H = m[1]!.length === 2 ? "h2" : "h3";
      blocks.push(<H key={`h${blocks.length}`}>{inline(m[2]!, `h${blocks.length}`)}</H>);
    } else if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || (m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      const ordered = /^\s*\d/.test(line);
      if (para.length) flush();
      if (!list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      list.items.push(m[1]!);
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flush();
      blocks.push(<blockquote key={`q${blocks.length}`}>{inline(m[1]!, `q${blocks.length}`)}</blockquote>);
    } else {
      if (list) flush();
      para.push(line.trim());
    }
  }
  flush();
  return <div className={className}>{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</div>;
}
