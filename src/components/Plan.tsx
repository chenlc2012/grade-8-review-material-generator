import { plan, subjectById } from "../data";
import { togglePlan, useStore } from "../store";
import { cn } from "../utils/cn";

export default function Plan({ go }: { go: (h: string) => void }) {
  const { plan: done } = useStore();
  const all = plan.reduce((n, d) => n + d.tasks.length, 0);
  const finished = Object.values(done).filter(Boolean).length;
  const pct = Math.round((finished / all) * 100);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-sky-600 to-indigo-600 p-6 text-white sm:p-8">
        <h2 className="text-3xl font-black">📅 14 天冲刺复习计划</h2>
        <p className="mt-2 max-w-2xl text-white/90">
          每天 2～3 科交叉复习，第 7 天与第 14 天为复盘日。时间不足 14 天时，可按顺序压缩：优先完成数学、英语、物理的计算与语法，再背诵文科。
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/25">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-sm font-semibold">
            {finished}/{all}（{pct}%）
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {plan.map((d) => (
          <div key={d.day} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg font-black text-white">{d.day}</div>
              <div>
                <div className="text-xs text-slate-500">第 {d.day} 天</div>
                <div className="font-bold text-slate-900">{d.title}</div>
              </div>
            </div>
            <ul className="space-y-2">
              {d.tasks.map((t, i) => {
                const k = `${d.day}-${i}`;
                const s = subjectById(t.subject)!;
                return (
                  <li key={k} className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={!!done[k]}
                      onChange={() => togglePlan(k)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-indigo-600"
                    />
                    <div className={cn("min-w-0 flex-1 text-sm leading-relaxed", done[k] && "text-slate-400 line-through")}>
                      <button
                        onClick={() => go(`#/s/${s.id}`)}
                        className="mr-2 rounded-md px-1.5 py-0.5 text-xs font-bold text-white no-underline"
                        style={{ background: s.color }}
                      >
                        {s.name}
                      </button>
                      {t.text}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
