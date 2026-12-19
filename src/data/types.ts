export type Block =
  | { type: "list"; title?: string; items: string[] }
  | { type: "table"; title?: string; head: string[]; rows: string[][]; cover?: boolean }
  | { type: "formula"; title?: string; items: string[] }
  | { type: "poem"; title: string; author: string; lines: string[]; notes: string[] };

export interface Chapter {
  id: string;
  title: string;
  tag?: string; // 例如 "第十三章"
  blocks: Block[];
}

export interface Question {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Subject {
  id: string;
  name: string;
  emoji: string;
  color: string;
  edition: string;
  intro: string;
  tips: string[];
  chapters: Chapter[];
  quiz: Question[];
}

// helpers -----------------------------------------------------------
export const L = (title: string | undefined, ...items: string[]): Block => ({ type: "list", title, items });
export const F = (title: string | undefined, ...items: string[]): Block => ({ type: "formula", title, items });
export const T = (title: string | undefined, head: string[], rows: string[][], cover = false): Block => ({
  type: "table",
  title,
  head,
  rows,
  cover,
});
export const P = (title: string, author: string, lines: string[], ...notes: string[]): Block => ({
  type: "poem",
  title,
  author,
  lines,
  notes,
});
