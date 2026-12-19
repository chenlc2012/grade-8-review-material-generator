import { useState } from "react";
import { subjectById } from "../data";
import { removeWrong, useStore } from "../store";
import { QuestionCard } from "./Quiz";

export default function WrongBook({ go }: { go: (h: string) => void }) {
  const { wrong } = useStore();
  const [picked, setPicked] = useState<Record<string, number>>({});

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-rose-500 to-orange-500 p-6 text-white sm:p-8">
        <h2 className="text-3xl font-black">📝 错题本</h2>
        <p className="mt-2 text-white/90">共 {wrong.length} 道错题。重新作答：答对后可以点“移出错题本”；答错的继续保留，直到真正掌握。</p>
      </div>

      {wrong.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <div className="text-5xl">🎯</div>
          <p className="mt-3 font-semibold text-slate-800">错题本是空的</p>
          <p className="mt-1 text-sm text-slate-500">去各科的「自测练习」做几道题吧，答错的题会自动出现在这里。</p>
          <button onClick={() => go("#/s/math/quiz")} className="mt-4 rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            去做题
          </button>
        </div>
      )}

      {wrong.map((w) => {
        const s = subjectById(w.s);
        const q = s?.quiz[w.i];
        if (!s || !q) return null;
        const key = `${w.s}-${w.i}`;
        const p = picked[key];
        return (
          <div key={key}>
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold" style={{ color: s.color }}>
              {s.emoji} {s.name}
            </div>
            <QuestionCard
              q={q}
              color={s.color}
              picked={p}
              onPick={(i) => setPicked((m) => ({ ...m, [key]: i }))}
              footer={
                <div className="mt-3 flex flex-wrap gap-2">
                  {p !== undefined && p === q.answer && (
                    <button onClick={() => removeWrong(w)} className="rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-white">
                      ✓ 已掌握，移出错题本
                    </button>
                  )}
                  {p !== undefined && p !== q.answer && (
                    <button
                      onClick={() => setPicked((m) => { const n = { ...m }; delete n[key]; return n; })}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700"
                    >
                      再试一次
                    </button>
                  )}
                  <button onClick={() => removeWrong(w)} className="rounded-lg px-3 py-1.5 text-sm text-slate-400 hover:text-rose-500">
                    直接删除
                  </button>
                </div>
              }
            />
          </div>
        );
      })}
    </div>
  );
}
