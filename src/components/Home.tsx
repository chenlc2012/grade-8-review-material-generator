import { subjects, totalChapters } from "../data";
import { setExam, useStore } from "../store";

function daysLeft(date: string) {
  if (!date) return null;
  const t = new Date(date + "T00:00:00").getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((t - today) / 86400000);
}

export default function Home({ go }: { go: (h: string) => void }) {
  const { done, exam, wrong, best } = useStore();
  const doneTotal = Object.values(done).filter(Boolean).length;
  const pct = Math.round((doneTotal / totalChapters) * 100);
  const left = daysLeft(exam);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-xl sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 text-[14rem] leading-none opacity-10">🎓</div>
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-medium">八年级上学期 · 期末考试</div>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">期末复习宝典</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-white/90">
              语文 · 数学 · 英语 · 物理 · 道德与法治 · 历史 · 地理 · 生物学，
              按教材章节整理知识点、公式、易错点，配套自测题与错题本。除英语为<b>沪教牛津版（2024）</b>外，其余学科均为<b>人教版（2024 新版）</b>。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => go("#/s/chinese")} className="rounded-xl bg-white px-5 py-2.5 font-bold text-indigo-700 shadow-md transition hover:scale-[1.03]">
                开始复习 →
              </button>
              <button onClick={() => go("#/plan")} className="rounded-xl border border-white/50 bg-white/10 px-5 py-2.5 font-semibold backdrop-blur transition hover:bg-white/20">
                📅 14 天冲刺计划
              </button>
              <button onClick={() => go("#/print")} className="rounded-xl border border-white/50 bg-white/10 px-5 py-2.5 font-semibold backdrop-blur transition hover:bg-white/20">
                🖨️ 导出 PDF
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
              <div className="text-sm font-medium text-white/80">⏳ 期末考试倒计时</div>
              {left === null ? (
                <div className="mt-2 text-sm text-white/90">设置考试日期，看看还剩几天：</div>
              ) : left >= 0 ? (
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-5xl font-black">{left}</span>
                  <span className="text-lg">天</span>
                </div>
              ) : (
                <div className="mt-2 text-lg font-bold">考试日期已过，祝你取得好成绩！🎉</div>
              )}
              <input
                type="date"
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="mt-3 w-full rounded-lg border-0 bg-white/90 px-3 py-2 text-sm text-slate-800 outline-none"
              />
            </div>
            <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">
              <div className="flex items-center justify-between text-sm font-medium text-white/80">
                <span>📈 总复习进度</span>
                <span>
                  {doneTotal}/{totalChapters} 章
                </span>
              </div>
              <div className="mt-2 text-4xl font-black">{pct}%</div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/25">
                <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">选择科目</h2>
          <span className="text-sm text-slate-500">点击卡片进入 · 进度自动保存在本机</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s) => {
            const d = s.chapters.filter((c) => done[`${s.id}:${c.id}`]).length;
            const p = Math.round((d / s.chapters.length) * 100);
            return (
              <button
                key={s.id}
                onClick={() => go(`#/s/${s.id}`)}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="absolute -right-3 -top-3 text-7xl opacity-10 transition group-hover:scale-110 group-hover:opacity-20">{s.emoji}</div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl text-white shadow" style={{ background: s.color }}>
                  {s.emoji}
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{s.name}</h3>
                <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-500">{s.edition}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {s.chapters.length} 个专题 · {s.quiz.length} 道自测
                  </span>
                  {best[s.id] !== undefined && <span className="font-semibold text-emerald-600">最佳 {best[s.id]}%</span>}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full transition-all" style={{ width: `${p}%`, background: s.color }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { icon: "📅", title: "14 天冲刺计划", desc: "按天拆分科目任务，可打勾记录完成情况。", to: "#/plan" },
          { icon: "📝", title: `错题本（${wrong.length}）`, desc: "自测中答错的题自动收录，反复练习直到答对。", to: "#/wrong" },
          { icon: "🔎", title: "全文搜索", desc: "输入关键词，如“辛亥革命”“平方差”，快速定位知识点。", to: "#/search" },
        ].map((x) => (
          <button
            key={x.title}
            onClick={() => go(x.to)}
            className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="text-3xl">{x.icon}</span>
            <span>
              <span className="block font-bold text-slate-900">{x.title}</span>
              <span className="mt-1 block text-sm text-slate-500">{x.desc}</span>
            </span>
          </button>
        ))}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-xl font-bold text-slate-900">📚 使用说明 & 教材版本</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
            <li>① 每个科目按<b>教材章节</b>整理：核心考点（★）、易错点（⚠）、公式/表格，一章一章打钩“已掌握”。</li>
            <li>② 表格右上角的「遮住答案自测」、古诗文的「默写模式」，可以边背边测。</li>
            <li>③ 每科有「自测练习」，答错自动进错题本；考前一天只刷错题本。</li>
            <li>④ 想要纸质版：点“导出 PDF”，在打印窗口选择「另存为 PDF」，可得到全科复习资料。</li>
            <li>⑤ 进度和错题保存在你的浏览器本地，换设备不会同步。</li>
          </ul>
          <div className="overflow-hidden rounded-xl border border-slate-200 text-sm">
            <table className="w-full">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  <th className="px-3 py-2">科目</th>
                  <th className="px-3 py-2">教材 / 范围</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((s) => (
                  <tr key={s.id} className="border-t border-slate-100">
                    <td className="px-3 py-2 font-medium" style={{ color: s.color }}>
                      {s.emoji} {s.name}
                    </td>
                    <td className="px-3 py-2 text-slate-600">{s.edition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
          说明：资料依据各科最新教材目录与课程标准整理，供复习参考；各地、各校进度和考试范围略有差异，请以老师发布的复习范围为准。英语单元词汇以课本词汇表为准。
        </p>
      </section>
    </div>
  );
}
