import { useState } from "react";
import type { Block } from "../data/types";
import { cn } from "../utils/cn";

function Item({ text, color }: { text: string; color: string }) {
  const star = text.startsWith("★ ");
  const warn = text.startsWith("⚠ ");
  const body = star || warn ? text.slice(2) : text;
  return (
    <li className="flex gap-2 leading-relaxed">
      <span
        className={cn("mt-[0.35em] shrink-0 text-xs", warn ? "text-amber-500" : "")}
        style={!warn ? { color } : undefined}
      >
        {warn ? "⚠" : star ? "★" : "●"}
      </span>
      <span
        className={cn(
          "min-w-0 flex-1",
          warn && "rounded-md bg-amber-50 px-2 py-0.5 text-amber-900 print:bg-transparent",
          star && "font-medium text-slate-900",
        )}
      >
        {body}
      </span>
    </li>
  );
}

function TableBlock({ block, color }: { block: Extract<Block, { type: "table" }>; color: string }) {
  const [covered, setCovered] = useState(false);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const last = block.head.length - 1;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        {block.title && <h4 className="font-semibold text-slate-800">{block.title}</h4>}
        {block.cover && (
          <button
            onClick={() => {
              setCovered((c) => !c);
              setShown({});
            }}
            className="no-print ml-auto shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition hover:bg-slate-50"
            style={{ borderColor: color, color }}
          >
            {covered ? "👀 显示答案" : "🙈 遮住答案自测"}
          </button>
        )}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr style={{ background: color + "14" }}>
              {block.head.map((h, i) => (
                <th key={i} className="border-b border-slate-200 px-3 py-2 text-left font-semibold text-slate-700">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((r, ri) => (
              <tr key={ri} className="odd:bg-white even:bg-slate-50/60">
                {r.map((c, ci) => {
                  const hide = covered && ci === last && !shown[ri];
                  return (
                    <td
                      key={ci}
                      onClick={() => hide && setShown((s) => ({ ...s, [ri]: true }))}
                      className={cn(
                        "border-b border-slate-100 px-3 py-2 align-top leading-relaxed text-slate-700",
                        ci === 0 && "font-medium text-slate-900",
                        hide && "cover-cell cursor-pointer select-none",
                      )}
                    >
                      {hide ? <span className="cover-text">{c}</span> : c}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PoemBlock({ block, color }: { block: Extract<Block, { type: "poem" }>; color: string }) {
  const [recite, setRecite] = useState(false);
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState(true);
  return (
    <div className="rounded-2xl border bg-gradient-to-br from-white to-slate-50 p-4 sm:p-5" style={{ borderColor: color + "55" }}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h4 className="font-serif text-lg font-bold text-slate-900">《{block.title}》</h4>
        <span className="text-sm text-slate-500">{block.author}</span>
        <div className="no-print ml-auto flex gap-2">
          <button
            onClick={() => {
              setRecite((r) => !r);
              setShown({});
            }}
            className="rounded-full border px-3 py-1 text-xs font-medium transition hover:bg-white"
            style={{ borderColor: color, color }}
          >
            {recite ? "👀 显示原文" : "✍️ 默写模式"}
          </button>
          <button
            onClick={() => setNotes((n) => !n)}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 transition hover:bg-white"
          >
            {notes ? "收起注释" : "展开注释"}
          </button>
        </div>
      </div>
      <div className="space-y-1.5 font-serif text-[15px] leading-8 text-slate-800 sm:text-base">
        {block.lines.map((ln, i) => {
          const hide = recite && !shown[i];
          return (
            <p
              key={i}
              onClick={() => hide && setShown((s) => ({ ...s, [i]: true }))}
              className={cn(
                "rounded-md px-2 transition",
                hide && "cover-cell cursor-pointer select-none bg-slate-100 hover:bg-slate-200",
              )}
              style={{ textIndent: "0" }}
            >
              {hide ? <span className="cover-text">{ln}</span> : ln}
            </p>
          );
        })}
        {recite && <p className="no-print pt-1 text-xs text-slate-400">点击灰色条可逐句显示；先在纸上默写，再对照。</p>}
      </div>
      {block.notes.length > 0 && (
        <ul className={cn("mt-4 space-y-1.5 border-t border-dashed border-slate-300 pt-3 text-sm text-slate-700", !notes && "hidden print:block")}>
          {block.notes.map((n, i) => (
            <Item key={i} text={n} color={color} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default function BlockView({ block, color }: { block: Block; color: string }) {
  switch (block.type) {
    case "list":
      return (
        <div className="space-y-2">
          {block.title && (
            <h4 className="flex items-center gap-2 font-semibold text-slate-800">
              <span className="inline-block h-4 w-1 rounded-full" style={{ background: color }} />
              {block.title}
            </h4>
          )}
          <ul className="space-y-1.5 text-[15px] text-slate-700">
            {block.items.map((t, i) => (
              <Item key={i} text={t} color={color} />
            ))}
          </ul>
        </div>
      );
    case "formula":
      return (
        <div className="rounded-2xl border p-4" style={{ background: color + "0d", borderColor: color + "40" }}>
          {block.title && (
            <h4 className="mb-2 flex items-center gap-2 font-semibold" style={{ color }}>
              <span>📌</span>
              {block.title}
            </h4>
          )}
          <ul className="space-y-1.5 text-[15px] text-slate-800">
            {block.items.map((t, i) => (
              <li key={i} className="flex gap-2 leading-relaxed">
                <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
                <span className="min-w-0 flex-1">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "table":
      return <TableBlock block={block} color={color} />;
    case "poem":
      return <PoemBlock block={block} color={color} />;
  }
}
