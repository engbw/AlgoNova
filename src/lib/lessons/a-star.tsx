import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

const W = 12, H = 8;
const WALLS = new Set(["3,1","3,2","3,3","3,4","3,5","6,2","6,3","6,4","6,5","6,6","9,1","9,2","9,3","9,4"]);
const START: [number, number] = [1, 4];
const GOAL: [number, number] = [10, 4];

type Cell = { x: number; y: number; g: number; f: number; parent?: string };
type Step = { open: Set<string>; closed: Set<string>; current?: string; path: string[]; msg: string };

function h(x: number, y: number) { return Math.abs(x - GOAL[0]) + Math.abs(y - GOAL[1]); }
function key(x: number, y: number) { return `${x},${y}`; }

function buildSteps(): Step[] {
  const open = new Map<string, Cell>();
  const closed = new Set<string>();
  const startCell: Cell = { x: START[0], y: START[1], g: 0, f: h(START[0], START[1]) };
  open.set(key(START[0], START[1]), startCell);
  const all = new Map<string, Cell>(); all.set(key(START[0], START[1]), startCell);
  const steps: Step[] = [{ open: new Set(open.keys()), closed: new Set(), path: [], msg: "Start" }];

  while (open.size) {
    let best: Cell | null = null;
    for (const c of open.values()) if (!best || c.f < best.f) best = c;
    if (!best) break;
    const k = key(best.x, best.y);
    open.delete(k); closed.add(k);
    steps.push({ open: new Set(open.keys()), closed: new Set(closed), current: k, path: [], msg: `Pick (${best.x},${best.y}) f=${best.f}` });
    if (best.x === GOAL[0] && best.y === GOAL[1]) {
      const path: string[] = []; let cur: Cell | undefined = best;
      while (cur) { path.unshift(key(cur.x, cur.y)); cur = cur.parent ? all.get(cur.parent) : undefined; }
      steps.push({ open: new Set(open.keys()), closed: new Set(closed), path, msg: `Goal reached. Path length ${path.length}` });
      return steps;
    }
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = best.x + dx, ny = best.y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const nk = key(nx, ny);
      if (WALLS.has(nk) || closed.has(nk)) continue;
      const tg = best.g + 1;
      const existing = open.get(nk);
      if (!existing || tg < existing.g) {
        const cell: Cell = { x: nx, y: ny, g: tg, f: tg + h(nx, ny), parent: k };
        open.set(nk, cell); all.set(nk, cell);
      }
    }
    steps.push({ open: new Set(open.keys()), closed: new Set(closed), current: k, path: [], msg: `Expand neighbors` });
  }
  steps.push({ open: new Set(), closed: new Set(closed), path: [], msg: "No path" });
  return steps;
}

function AStarViz() {
  const steps = useMemo(() => buildSteps(), []);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="mx-auto" style={{ maxWidth: 480 }}>
          <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${W}, 1fr)` }}>
            {Array.from({ length: H }).map((_, y) => Array.from({ length: W }).map((_, x) => {
              const k = key(x, y);
              let cls = "bg-card border-border";
              if (WALLS.has(k)) cls = "bg-foreground/80 border-foreground";
              else if (s.path.includes(k)) cls = "bg-emerald-500 border-emerald-700";
              else if (s.current === k) cls = "bg-amber-500 border-amber-700";
              else if (s.closed.has(k)) cls = "bg-rose-500/40 border-rose-600";
              else if (s.open.has(k)) cls = "bg-sky-500/40 border-sky-600";
              if (k === key(START[0], START[1])) cls += " ring-2 ring-emerald-500";
              if (k === key(GOAL[0], GOAL[1])) cls += " ring-2 ring-violet-500";
              return <div key={k} className={`aspect-square rounded-sm border ${cls}`} />;
            }))}
          </div>
          <div className="mt-2 flex gap-3 text-[10px] text-muted-foreground justify-center flex-wrap">
            <span><span className="inline-block w-2.5 h-2.5 bg-sky-500/40 rounded-sm me-1" />open</span>
            <span><span className="inline-block w-2.5 h-2.5 bg-rose-500/40 rounded-sm me-1" />closed</span>
            <span><span className="inline-block w-2.5 h-2.5 bg-amber-500 rounded-sm me-1" />current</span>
            <span><span className="inline-block w-2.5 h-2.5 bg-emerald-500 rounded-sm me-1" />path</span>
          </div>
        </div>
      )}
      caption={(s) => <span>{s.msg}</span>}
    />
  );
}

export const aStarContent: LessonContent = {
  explanation: {
    en: "A* (A-star) is the gold-standard pathfinding algorithm in games and robotics. It explores like Dijkstra but adds a HEURISTIC h(n) that estimates the distance from a node to the goal. The score for a node is:\n\n   f(n) = g(n) + h(n)\n\nwhere g(n) is the actual cost to reach n from the start. A* always expands the open node with the smallest f. If h is ADMISSIBLE (never overestimates the true remaining cost), A* is guaranteed to find an optimal path — but it explores far fewer nodes than Dijkstra because the heuristic pulls the search toward the goal.\n\nTypical heuristics on grids: Manhattan distance (4-way movement) or octile distance (8-way movement).",
    ar: "A* خوارزمية إيجاد المسار: تجمع التكلفة الفعلية g مع تقدير heuristic h: f = g + h. إن كان h لا يبالغ، تجد المسار الأمثل أسرع من ديكسترا. شائعة في الألعاب والروبوتات.",
  },
  keyPoints: [
    { en: "f(n) = g(n) + h(n).", ar: "f = g + h." },
    { en: "Admissible heuristic ⇒ optimal path.", ar: "heuristic مقبول ⇒ مسار أمثل." },
    { en: "Faster than Dijkstra in practice.", ar: "أسرع من ديكسترا عمليًا." },
    { en: "Backbone of game AI navigation.", ar: "أساس ذكاء التنقّل في الألعاب." },
  ],
  visual: <AStarViz />,
  code: [
    { lang: "Python", body: "import heapq\n\ndef a_star(start, goal, neighbors, h):\n    open_pq = [(h(start), 0, start, [start])]\n    seen = {}\n    while open_pq:\n        f, g, u, path = heapq.heappop(open_pq)\n        if u == goal: return path\n        if u in seen and seen[u] <= g: continue\n        seen[u] = g\n        for v, w in neighbors(u):\n            ng = g + w\n            heapq.heappush(open_pq, (ng + h(v), ng, v, path + [v]))\n    return None" },
    { lang: "JavaScript", body: "function aStar(start, goal, neighbors, h) {\n  const open = [[h(start), 0, start, [start]]];\n  const seen = new Map();\n  while (open.length) {\n    open.sort((a, b) => a[0] - b[0]);\n    const [f, g, u, path] = open.shift();\n    if (u === goal) return path;\n    if (seen.has(u) && seen.get(u) <= g) continue;\n    seen.set(u, g);\n    for (const [v, w] of neighbors(u)) {\n      const ng = g + w;\n      open.push([ng + h(v), ng, v, [...path, v]]);\n    }\n  }\n  return null;\n}" },
  ],
  quizXp: 55,
  quiz: [
    { q: "A*'s score for a node is…", options: ["f = g + h", "f = g · h", "f = g − h", "f = h only"], correct: 0 },
    { q: "What does g(n) represent?", options: ["Estimated distance to goal", "Actual cost from start to n", "Number of neighbors", "Random noise"], correct: 1 },
    { q: "What does h(n) represent?", options: ["Cost from start", "Heuristic estimate of cost to goal", "Number of obstacles", "Random noise"], correct: 1 },
    { q: "An ADMISSIBLE heuristic must…", options: ["Always overestimate", "Never overestimate the true remaining cost", "Be zero", "Be the Euclidean distance"], correct: 1 },
    { q: "Common heuristic on a 4-way grid?", options: ["Euclidean", "Manhattan", "Cosine", "Random"], correct: 1 },
  ],
};
