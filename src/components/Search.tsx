import { useMemo, useState } from "react";
import { subjects } from "../data";
import type { Block } from "../data/types";

interface Entry {
  sid: string;
  sname: string;
  color: string;
  cid: string;
  ctitle: string;
  btitle: string;
  text: string;
}

function blockText(b: Block): { title: string; text: string } {
  switch (b.type) {
    case "list":
    case "formula":
      return { title: b.title ?? "", text: b.items.join("\n") };
    case "table":
      return { title: b.title ?? "", text: b.rows.map((r) => r.join(" | ")).join("\n") };
    case "poem":
      return { title: `《${b.title}》${b.author}`, text: [...b.lines, ...b.notes].join("\n") };
  }
}

const entries: Entry[] = subjects.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.blocks.map((b) => {
      const { title, text } = blockText(b);
      return { sid: s.id, sname: s.name, color: s.color, cid: c.id, ctitle: c.title, btitle: title, text };
    }),
  ),
);

function snippet(text: string, q: string) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return null;
  const start = Math.max(0, i - 30);
  const end = Math.min(text.length, i + q.length + 70);
  return (
    <>
      {start > 0 && "…"}
      {text.slice(start, i)}
      <mark className="rounded bg-yellow-200 px-0.5">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length, end)}
      {end < text.length && "…"}
    </>
  );
}

export default function Search({ go }: { go: (h: string) => void }) {
  const [q, setQ] = useState("");
  const query = q.trim();
  const results = useMemo(() => {
    if (!query) return [];
    const lq = query.toLowerCase();
    return entries.filter((e) => (e.btitle + "\n" + e.text + "\n" + e.ctitle).toLowerCase().includes(lq)).slice(0, 60);
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-600 p-6 text-white sm:p-8">
        <h2 className="text-3xl font-black">🔎 全文搜索</h2>
        <p className="mt-2 text-white/80">在全部 8 个科目的知识点中搜索，例如：辛亥革命、平方差、现在完成时、季风、蚯蚓。</p>
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="输入关键词…"
          className="mt-4 w-full rounded-xl border-0 bg-white px-4 py-3 text-slate-900 outline-none ring-2 ring-transparent focus:ring-indigo-400"
        />
      </div>
      {query && <p className="text-sm text-slate-500">找到 {results.length} 条相关内容{results.length >= 60 ? "（仅显示前 60 条）" : ""}</p>}
      <div className="space-y-3">
        {results.map((r, i) => (
          <button
            key={i}
            onClick={() => go(`#/s/${r.sid}/${r.cid}`)}
            className="block w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md"
          >
            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md px-2 py-0.5 font-bold text-white" style={{ background: r.color }}>
                {r.sname}
              </span>
              <span className="text-slate-500">{r.ctitle}</span>
              {r.btitle && <span className="font-semibold text-slate-700">› {r.btitle}</span>}
            </div>
            <p className="text-sm leading-relaxed text-slate-600">{snippet(r.btitle + "：" + r.text.replace(/\n/g, " ／ "), query)}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
