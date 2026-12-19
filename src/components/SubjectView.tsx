import type { Subject } from "../data/types";
import { toggleDone, useStore } from "../store";
import { cn } from "../utils/cn";
import BlockView from "./BlockView";

export default function SubjectView({ subject, printMode = false }: { subject: Subject; printMode?: boolean }) {
  const { done } = useStore();
  const doneCount = subject.chapters.filter((c) => done[`${subject.id}:${c.id}`]).length;

  return (
    <section id={`subject-${subject.id}`} className={cn("space-y-6", printMode && "print-page")}>
      <header
        className="relative overflow-hidden rounded-3xl p-6 text-white sm:p-8 print:rounded-none"
        style={{ background: `linear-gradient(135deg, ${subject.color}, ${subject.color}aa)` }}
      >
        <div className="absolute -right-6 -top-6 select-none text-[9rem] leading-none opacity-15">{subject.emoji}</div>
        <div className="relative">
          <div className="text-sm font-medium opacity-90">{subject.edition}</div>
          <h2 className="mt-1 text-3xl font-black tracking-wide sm:text-4xl">
            {subject.emoji} {subject.name}
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/95">{subject.intro}</p>
          <div className="no-print mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm">
            已掌握 {doneCount}/{subject.chapters.length} 章
          </div>
        </div>
      </header>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 print:bg-transparent">
        <h3 className="mb-2 font-bold text-amber-900">💡 复习策略</h3>
        <ul className="grid gap-1.5 text-sm text-amber-900/90 sm:grid-cols-2">
          {subject.tips.map((t, i) => (
            <li key={i} className="flex gap-2 leading-relaxed">
              <span className="font-bold">{i + 1}.</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      {!printMode && (
        <nav className="no-print sticky top-[60px] z-20 -mx-4 overflow-x-auto bg-white/90 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:border-slate-200 sm:px-3">
          <div className="flex gap-2 whitespace-nowrap">
            {subject.chapters.map((c) => {
              const ok = done[`${subject.id}:${c.id}`];
              return (
                <button
                  key={c.id}
                  onClick={() => document.getElementById(`ch-${subject.id}-${c.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition",
                    ok ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
                  )}
                >
                  {ok && "✓ "}
                  {c.tag ? c.tag.replace(/ ·.*$/, "") + " " : ""}
                  {c.title.length > 8 ? c.title.slice(0, 8) + "…" : c.title}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {subject.chapters.map((c) => {
        const key = `${subject.id}:${c.id}`;
        const ok = done[key];
        return (
          <article
            key={c.id}
            id={`ch-${subject.id}-${c.id}`}
            className="scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 print:break-inside-auto print:shadow-none"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4">
              <div>
                {c.tag && (
                  <span className="mb-1 inline-block rounded-md px-2 py-0.5 text-xs font-semibold text-white" style={{ background: subject.color }}>
                    {c.tag}
                  </span>
                )}
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{c.title}</h3>
              </div>
              <button
                onClick={() => toggleDone(key)}
                className={cn(
                  "no-print ml-auto rounded-full border px-4 py-1.5 text-sm font-medium transition",
                  ok ? "border-emerald-400 bg-emerald-500 text-white" : "border-slate-300 text-slate-600 hover:bg-slate-50",
                )}
              >
                {ok ? "✓ 已掌握" : "标记为已掌握"}
              </button>
            </div>
            <div className="space-y-6">
              {c.blocks.map((b, i) => (
                <BlockView key={i} block={b} color={subject.color} />
              ))}
            </div>
          </article>
        );
      })}
    </section>
  );
}
