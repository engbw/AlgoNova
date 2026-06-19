import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

const NODES = ["A", "B", "C", "D", "E"] as const;
const POS: Record<string, [number, number]> = { A: [60, 150], B: [180, 60], C: [180, 240], D: [320, 150], E: [440, 150] };
const EDGES: [string, string, number][] = [["A", "B", 2], ["A", "C", 5], ["B", "C", 1], ["B", "D", 7], ["C", "D", 3], ["D", "E", 1]];

type Step = { dist: Record<string, number>; visited: string[]; current?: string; msg: string };

function dijkstraSteps(start: string): Step[] {
  const dist: Record<string, number> = {}; NODES.forEach((n) => dist[n] = Infinity);
  dist[start] = 0;
  const visited: string[] = [];
  const steps: Step[] = [{ dist: { ...dist }, visited: [], msg: `Init: dist[${start}]=0` }];
  while (visited.length < NODES.length) {
    let u: string | null = null; let best = Infinity;
    for (const n of NODES) if (!visited.includes(n) && dist[n] < best) { best = dist[n]; u = n; }
    if (!u) break;
    visited.push(u);
    steps.push({ dist: { ...dist }, visited: [...visited], current: u, msg: `Pick ${u} (smallest dist=${dist[u]})` });
    for (const [a, b, w] of EDGES) {
      const [from, to] = a === u ? [a, b] : b === u ? [b, a] : [null, null];
      if (!from) continue;
      if (dist[u] + w < dist[to!]) { dist[to!] = dist[u] + w; }
    }
    steps.push({ dist: { ...dist }, visited: [...visited], current: u, msg: `Relax edges from ${u}` });
  }
  steps.push({ dist: { ...dist }, visited: [...visited], msg: "Done — shortest distances finalized" });
  return steps;
}

function DijkstraViz() {
  const steps = useMemo(() => dijkstraSteps("A"), []);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="mx-auto" style={{ maxWidth: 500 }}>
          <svg viewBox="0 0 500 320" className="w-full h-72">
            {EDGES.map(([a, b, w]) => (
              <g key={`${a}-${b}`}>
                <line x1={POS[a][0]} y1={POS[a][1]} x2={POS[b][0]} y2={POS[b][1]} className="stroke-muted-foreground/40" strokeWidth={2} />
                <text x={(POS[a][0] + POS[b][0]) / 2} y={(POS[a][1] + POS[b][1]) / 2 - 4} textAnchor="middle" className="text-xs font-mono fill-amber-600 dark:fill-amber-400 font-bold">{w}</text>
              </g>
            ))}
            {NODES.map((n) => {
              const isCur = s.current === n;
              const isVisited = s.visited.includes(n);
              const fill = isCur ? "fill-amber-500" : isVisited ? "fill-emerald-500" : "fill-card stroke-border";
              return (
                <g key={n}>
                  <circle cx={POS[n][0]} cy={POS[n][1]} r={22} className={fill} strokeWidth={2} />
                  <text x={POS[n][0]} y={POS[n][1] + 4} textAnchor="middle" className={`text-sm font-bold ${isCur || isVisited ? "fill-white" : "fill-foreground"}`}>{n}</text>
                  <text x={POS[n][0]} y={POS[n][1] + 40} textAnchor="middle" className="text-xs font-mono fill-primary font-bold">{s.dist[n] === Infinity ? "∞" : s.dist[n]}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
      caption={(s) => <span className="font-mono">{s.msg}</span>}
    />
  );
}

export const dijkstraContent: LessonContent = {
  explanation: {
    en: "Dijkstra's Algorithm finds the SHORTEST PATH from a source to every other node in a graph with NON-NEGATIVE edge weights. The idea: keep a tentative distance for every node (infinity at first, 0 for the source). Repeatedly pick the unvisited node with the smallest tentative distance, mark it visited, then RELAX every outgoing edge — meaning, if going through the current node makes a neighbor's distance shorter, update it.\n\nWith a binary heap (priority queue) the running time is O((V + E) log V). Dijkstra does NOT work on graphs with negative edge weights — use Bellman-Ford for those.",
    ar: "خوارزمية ديكسترا تجد أقصر مسار من المصدر إلى كل عقدة في رسم بأوزان غير سالبة. التعقيد O((V + E) log V) باستخدام الكومة. لا تعمل مع أوزان سالبة.",
  },
  keyPoints: [
    { en: "Single-source shortest path.", ar: "أقصر مسار من مصدر واحد." },
    { en: "Edge weights must be NON-NEGATIVE.", ar: "يجب أن تكون الأوزان غير سالبة." },
    { en: "With a heap: O((V + E) log V).", ar: "مع كومة: O((V + E) log V)." },
    { en: "Used in GPS routing, network protocols.", ar: "يُستخدم في الملاحة وبروتوكولات الشبكات." },
  ],
  visual: <DijkstraViz />,
  code: [
    { lang: "Python", body: "import heapq\n\ndef dijkstra(graph, start):\n    dist = {n: float('inf') for n in graph}\n    dist[start] = 0\n    pq = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]: continue\n        for v, w in graph[u]:\n            nd = d + w\n            if nd < dist[v]:\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return dist" },
    { lang: "JavaScript", body: "function dijkstra(graph, start) {\n  const dist = Object.fromEntries(Object.keys(graph).map(k => [k, Infinity]));\n  dist[start] = 0;\n  const pq = [[0, start]];\n  while (pq.length) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [d, u] = pq.shift();\n    if (d > dist[u]) continue;\n    for (const [v, w] of graph[u]) {\n      const nd = d + w;\n      if (nd < dist[v]) { dist[v] = nd; pq.push([nd, v]); }\n    }\n  }\n  return dist;\n}" },
  ],
  quizXp: 50,
  quiz: [
    { q: "Dijkstra finds…", options: ["Longest path", "Shortest path from a source", "Cycles", "Spanning tree"], correct: 1 },
    { q: "Dijkstra fails when edge weights are…", options: ["Large", "Negative", "Equal", "Floats"], correct: 1 },
    { q: "Best data structure for the unvisited set?", options: ["Stack", "Queue", "Min-heap / priority queue", "Hash table"], correct: 2 },
    { q: "Time complexity with a binary heap?", options: ["O(V)", "O(V²)", "O((V + E) log V)", "O(V!)"], correct: 2 },
    { q: "What does 'relaxing an edge' mean?", options: ["Removing it", "Updating the neighbor's distance if a shorter path is found", "Doubling its weight", "Reversing direction"], correct: 1 },
  ],
};
