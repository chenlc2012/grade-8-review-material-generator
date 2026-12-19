import { useCallback, useEffect, useState } from "react";
import { subjectById, subjects } from "./data";
import { useStore } from "./store";
import { cn } from "./utils/cn";
import Home from "./components/Home";
import SubjectView from "./components/SubjectView";
import Quiz from "./components/Quiz";
import Plan from "./components/Plan";
import WrongBook from "./components/WrongBook";
import Search from "./components/Search";

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash || "#/");
  useEffect(() => {
    const on = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const { wrong } = useStore();
  const go = useCallback((h: string) => {
    window.location.hash = h;
  }, []);

  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const page = parts[0] ?? "home";
  const sid = page === "s" ? parts[1] : undefined;
  const sub = sid ? subjectById(sid) : undefined;
  const tab = parts[2];

  // scroll handling
  useEffect(() => {
    if (page === "s" && tab && tab !== "quiz") {
      const t = setTimeout(() => {
        document.getElementById(`ch-${sid}-${tab}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [hash, page, sid, tab]);

  const printAll = page === "print";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center gap-2 px-4">
          <button onClick={() => go("#/")} className="flex shrink-0 items-center gap-2 font-black text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">🎓</span>
            <span className="hidden sm:inline">期末复习宝典</span>
          </button>
          <nav className="ml-2 flex flex-1 gap-1 overflow-x-auto">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => go(`#/s/${s.id}`)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition",
                  sid === s.id ? "text-white shadow" : "text-slate-600 hover:bg-slate-100",
                )}
                style={sid === s.id ? { background: s.color } : undefined}
              >
                {s.name}
              </button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1">
            <button title="搜索" onClick={() => go("#/search")} className={cn("rounded-lg px-2.5 py-1.5 text-lg hover:bg-slate-100", page === "search" && "bg-slate-100")}>
              🔎
            </button>
            <button title="冲刺计划" onClick={() => go("#/plan")} className={cn("rounded-lg px-2.5 py-1.5 text-lg hover:bg-slate-100", page === "plan" && "bg-slate-100")}>
              📅
            </button>
            <button title="错题本" onClick={() => go("#/wrong")} className={cn("relative rounded-lg px-2.5 py-1.5 text-lg hover:bg-slate-100", page === "wrong" && "bg-slate-100")}>
              📝
              {wrong.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {wrong.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className={cn("mx-auto max-w-6xl px-4 py-6 sm:py-8", printAll && "max-w-4xl")}>
        {page === "home" && <Home go={go} />}

        {page === "s" && sub && (
          <div className="space-y-5">
            <div className="no-print flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200">
                {[
                  { k: "", label: "📖 知识梳理" },
                  { k: "quiz", label: `✏️ 自测练习（${sub.quiz.length}）` },
                ].map((t) => {
                  const active = t.k === "quiz" ? tab === "quiz" : tab !== "quiz";
                  return (
                    <button
                      key={t.k}
                      onClick={() => go(`#/s/${sub.id}${t.k ? "/" + t.k : ""}`)}
                      className={cn("rounded-full px-4 py-1.5 text-sm font-semibold transition", active ? "text-white" : "text-slate-600 hover:bg-slate-100")}
                      style={active ? { background: sub.color } : undefined}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => window.print()}
                className="ml-auto rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                🖨️ 打印本科 / 存为 PDF
              </button>
            </div>
            {tab === "quiz" ? <Quiz subject={sub} /> : <SubjectView subject={sub} />}
          </div>
        )}

        {page === "s" && !sub && <p className="py-20 text-center text-slate-500">未找到该科目。</p>}
        {page === "plan" && <Plan go={go} />}
        {page === "wrong" && <WrongBook go={go} />}
        {page === "search" && <Search go={go} />}

        {printAll && (
          <div className="space-y-10">
            <div className="no-print rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
              <h2 className="text-xl font-bold text-indigo-900">🖨️ 导出全科复习资料 PDF</h2>
              <p className="mt-1 text-sm leading-relaxed text-indigo-900/80">
                点击下方按钮，在浏览器的打印窗口中把“目标打印机”选为<b>「另存为 PDF」</b>，纸张 A4，建议勾选“背景图形”，即可得到完整的全科资料（约 60～80 页）。
                下方是预览。
              </p>
              <div className="mt-3 flex gap-3">
                <button onClick={() => window.print()} className="rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white shadow hover:bg-indigo-700">
                  打印 / 保存为 PDF
                </button>
                <button onClick={() => go("#/")} className="rounded-xl border border-indigo-300 px-5 py-2 font-medium text-indigo-700">
                  返回首页
                </button>
              </div>
            </div>

            <section className="rounded-3xl bg-white p-8 text-center shadow-sm print:shadow-none">
              <div className="text-6xl">🎓</div>
              <h1 className="mt-3 text-4xl font-black text-slate-900">八年级上册 · 期末复习宝典</h1>
              <p className="mt-2 text-slate-600">语文 数学 英语 物理 道德与法治 历史 地理 生物学</p>
              <p className="mt-1 text-sm text-slate-500">人教版（2024 新版）+ 沪教牛津版英语（2024）</p>
              <ol className="mx-auto mt-6 grid max-w-md gap-1.5 text-left text-sm">
                {subjects.map((s, i) => (
                  <li key={s.id} className="flex items-center gap-3 border-b border-dashed border-slate-200 py-1.5">
                    <span className="w-5 font-bold" style={{ color: s.color }}>
                      {i + 1}
                    </span>
                    <span className="font-semibold">
                      {s.emoji} {s.name}
                    </span>
                    <span className="ml-auto text-xs text-slate-500">{s.chapters.length} 个专题</span>
                  </li>
                ))}
              </ol>
            </section>

            {subjects.map((s) => (
              <SubjectView key={s.id} subject={s} printMode />
            ))}
          </div>
        )}
      </main>

      <footer className="no-print border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        八年级上册期末复习宝典 · 预祝考试顺利 🍀
      </footer>
    </div>
  );
}
