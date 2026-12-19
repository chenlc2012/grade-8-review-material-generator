import { useState } from "react";
import type { Question, Subject } from "../data/types";
import { addWrong, saveBest } from "../store";
import { cn } from "../utils/cn";

const LETTERS = ["A", "B", "C", "D", "E"];

export function QuestionCard({
  q,
  index,
  color,
  picked,
  onPick,
  footer,
}: {
  q: Question;
  index?: number;
  color: string;
  picked: number | undefined;
  onPick: (i: number) => void;
  footer?: React.ReactNode;
}) {
  const answered = picked !== undefined;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="mb-3 font-medium leading-relaxed text-slate-900">
        {index !== undefined && (
          <span className="mr-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold text-white" style={{ background: color }}>
            {index + 1}
          </span>
        )}
        {q.q}
      </p>
      <div className="grid gap-2">
        {q.options.map((o, i) => {
          const isRight = i === q.answer;
          const isPicked = picked === i;
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => onPick(i)}
              className={cn(
                "flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition",
                !answered && "border-slate-200 hover:border-slate-400 hover:bg-slate-50",
                answered && isRight && "border-emerald-500 bg-emerald-50 text-emerald-900",
                answered && isPicked && !isRight && "border-rose-400 bg-rose-50 text-rose-900",
                answered && !isRight && !isPicked && "border-slate-200 opacity-60",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  answered && isRight && "border-emerald-500 bg-emerald-500 text-white",
                  answered && isPicked && !isRight && "border-rose-500 bg-rose-500 text-white",
                )}
              >
                {LETTERS[i]}
              </span>
              <span className="leading-relaxed">{o}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
          <b className={picked === q.answer ? "text-emerald-600" : "text-rose-600"}>
            {picked === q.answer ? "✔ 回答正确" : `✘ 正确答案：${LETTERS[q.answer]}`}
          </b>
          <span className="ml-2">解析：{q.explain}</span>
        </div>
      )}
      {footer}
    </div>
  );
}

export default function Quiz({ subject }: { subject: Subject }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [round, setRound] = useState(0);
  const total = subject.quiz.length;
  const answeredCount = Object.keys(picked).length;
  const correct = Object.entries(picked).filter(([i, p]) => subject.quiz[+i].answer === p).length;
  const finished = answeredCount === total;

  const pick = (i: number, p: number) => {
    setPicked((m) => {
      if (m[i] !== undefined) return m;
      const next = { ...m, [i]: p };
      if (p !== subject.quiz[i].answer) addWrong({ s: subject.id, i });
      if (Object.keys(next).length === total) {
        const c = Object.entries(next).filter(([k, v]) => subject.quiz[+k].answer === v).length;
        saveBest(subject.id, Math.round((c / total) * 100));
      }
      return next;
    });
  };

  return (
    <div key={round} className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${subject.color}, ${subject.color}bb)` }}>
        <div>
          <div className="text-lg font-bold">{subject.name} · 自测练习（{total} 题）</div>
          <div className="text-sm opacity-90">点选答案立即判分；答错的题会自动进入「错题本」。</div>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="rounded-xl bg-white/20 px-4 py-2 text-center">
            <div className="text-xl font-bold leading-none">
              {correct}/{answeredCount || 0}
            </div>
            <div className="text-xs opacity-90">答对/已答</div>
          </div>
          <button
            onClick={() => {
              setPicked({});
              setRound((r) => r + 1);
            }}
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold shadow-sm"
            style={{ color: subject.color }}
          >
            重做一遍
          </button>
        </div>
      </div>

      {subject.quiz.map((q, i) => (
        <QuestionCard key={i} q={q} index={i} color={subject.color} picked={picked[i]} onPick={(p) => pick(i, p)} />
      ))}

      {finished && (
        <div className="rounded-2xl border-2 border-dashed p-6 text-center" style={{ borderColor: subject.color }}>
          <div className="text-4xl">{correct === total ? "🏆" : correct / total >= 0.8 ? "🎉" : correct / total >= 0.6 ? "👍" : "💪"}</div>
          <div className="mt-2 text-xl font-bold text-slate-900">
            得分 {correct} / {total}（{Math.round((correct / total) * 100)}%）
          </div>
          <p className="mt-1 text-sm text-slate-600">
            {correct === total ? "全对！保持状态。" : correct / total >= 0.8 ? "非常不错，再回看错题吧。" : "回到知识梳理复习一下，再来一次！"}
          </p>
        </div>
      )}
    </div>
  );
}

