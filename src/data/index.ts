import { chinese } from "./chinese";
import { math } from "./math";
import { english } from "./english";
import { physics } from "./physics";
import { politics } from "./politics";
import { history } from "./history";
import { geography } from "./geography";
import { biology } from "./biology";
import type { Subject } from "./types";

export const subjects: Subject[] = [chinese, math, english, physics, politics, history, geography, biology];

export const subjectById = (id: string) => subjects.find((s) => s.id === id);

export const totalChapters = subjects.reduce((n, s) => n + s.chapters.length, 0);

export interface PlanDay {
  day: number;
  title: string;
  tasks: { subject: string; text: string }[];
}

export const plan: PlanDay[] = [
  { day: 1, title: "几何起步 + 英语打底", tasks: [
    { subject: "math", text: "第十三章 三角形（三边关系、内外角）；第十四章 全等三角形（五种判定）" },
    { subject: "english", text: "Unit 1–2：词汇短语默写，some/any 与数词语法" },
  ] },
  { day: 2, title: "物理上 + 语文积累", tasks: [
    { subject: "physics", text: "第一章 机械运动；第二章 声现象（速度计算、三特性）" },
    { subject: "chinese", text: "文学常识速记；唐诗五首背诵默写" },
  ] },
  { day: 3, title: "近代史前半 + 动物类群", tasks: [
    { subject: "history", text: "第一、二单元：鸦片战争 → 八国联军侵华（条约对比表）" },
    { subject: "biology", text: "第一章 动物的主要类群：无脊椎动物表格" },
  ] },
  { day: 4, title: "轴对称 + 比较级", tasks: [
    { subject: "math", text: "第十五章 轴对称（等腰三角形、最短路径）" },
    { subject: "english", text: "Unit 3–4：比较级最高级、as…as" },
  ] },
  { day: 5, title: "物态变化 + 光 + 中国疆域", tasks: [
    { subject: "physics", text: "第三章 物态变化；第四章 光现象（作图）" },
    { subject: "geography", text: "第一章 疆域、人口、民族；背 34 个省级行政区" },
  ] },
  { day: 6, title: "文言文 + 道法前半", tasks: [
    { subject: "chinese", text: "《三峡》《答谢中书书》《记承天寺夜游》《与朱元思书》翻译与默写" },
    { subject: "politics", text: "第一、二单元：社会生活、网络、规则、道德、守法" },
  ] },
  { day: 7, title: "全科错题复盘日", tasks: [
    { subject: "math", text: "整理前 6 天错题，重做；打开“错题本”" },
    { subject: "english", text: "全部单词短语再过一遍" },
  ] },
  { day: 8, title: "代数运算 + 现在完成时", tasks: [
    { subject: "math", text: "第十六、十七章：幂运算、乘法公式、因式分解" },
    { subject: "english", text: "Unit 5–6：现在完成时三用法、since/for、延续性动词" },
  ] },
  { day: 9, title: "透镜密度 + 近代史中段", tasks: [
    { subject: "physics", text: "第五章 透镜成像规律；第六章 质量与密度（实验+计算）" },
    { subject: "history", text: "第三、四、五单元：辛亥革命、五四、中共成立、长征" },
  ] },
  { day: 10, title: "动物行为 + 自然环境", tasks: [
    { subject: "biology", text: "脊椎动物、动物运动和行为、社会行为" },
    { subject: "geography", text: "第二章 地形、气候、河流" },
  ] },
  { day: 11, title: "现代文阅读 + 道法后半", tasks: [
    { subject: "chinese", text: "新闻、回忆性散文、背影、白杨礼赞、说明文答题方法" },
    { subject: "politics", text: "第三、四单元：责任、奉献、国家利益、国家安全" },
  ] },
  { day: 12, title: "分式 + 英语写作", tasks: [
    { subject: "math", text: "第十八章 分式（运算与分式方程，必须检验！）" },
    { subject: "english", text: "Unit 7–8：条件句、should/had better；背作文万能句并写一篇" },
  ] },
  { day: 13, title: "地理收官 + 抗战解放 + 微生物", tasks: [
    { subject: "geography", text: "第三、四、五章：资源、农业工业交通、环境保护" },
    { subject: "history", text: "第六、七单元 + 重大事件时间表" },
    { subject: "biology", text: "细菌真菌病毒；生物分类与多样性保护" },
  ] },
  { day: 14, title: "模拟自测 + 查缺补漏", tasks: [
    { subject: "chinese", text: "古诗文默写；写一篇作文（限时 50 分钟）" },
    { subject: "math", text: "各科“自测练习”刷一遍，清空错题本" },
    { subject: "english", text: "早睡、整理考试用品，保持状态！" },
  ] },
];
