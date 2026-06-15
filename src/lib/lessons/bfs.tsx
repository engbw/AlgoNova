import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

const GRAPH: Record<string, string[]> = {
  A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"], E: ["B", "F"], F: ["C", "E", "G"], G: ["F"],
};
const POS: Record<string, [number, number]> = { A: [200, 40], B: [100, 110], C: [300, 110], D: [40, 190], E: [160, 190], F: [300, 190], G: [380, 260] };

type Step = { visited: string[]; queue: string[]; current?: string; msg: string };

function bfsSteps(start: string): Step[] {
  const visited: string[] = [];
  const queue: string[] = [start];
  const steps: Step[] = [{ visited: [], queue: [start], msg: `Start: enqueue ${start}` }];
  while (queue.length) {
    const cur = queue.shift()!;
    if (visited.includes(cur)) continue;
    visited.push(cur);
    steps.push({ visited: [...visited], queue: [...queue], current: cur, msg: `Visit ${cur}` });
    for (const nb of GRAPH[cur]) if (!visited.includes(nb) && !queue.includes(nb)) queue.push(nb);
    steps.push({ visited: [...visited], queue: [...queue], current: cur, msg: `Enqueue unvisited neighbors of ${cur}` });
  }
  steps.push({ visited: [...visited], queue: [], msg: "Done" });
  return steps;
}

function GraphViz({ traversal }: { traversal: (start: string) => Step[] }) {
  const steps = useMemo(() => traversal("A"), [traversal]);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="relative mx-auto" style={{ maxWidth: 440 }}>
          <svg viewBox="0 0 440 300" className="w-full h-72">
            {Object.entries(GRAPH).map(([n, ns]) => ns.filter((m) => m > n).map((m) => (
              <line key={`${n}-${m}`} x1={POS[n][0]} y1={POS[n][1]} x2={POS[m][0]} y2={POS[m][1]} className="stroke-muted-foreground/40" strokeWidth={1.5} />
            )))}
            {Object.entries(POS).map(([n, [x, y]]) => {
              const isCur = s.current === n;
              const isVisited = s.visited.includes(n);
              const inQ = s.queue.includes(n);
              const fill = isCur ? "fill-amber-500" : isVisited ? "fill-emerald-500" : inQ ? "fill-primary" : "fill-card stroke-border";
              const tcol = isCur || isVisited || inQ ? "fill-white" : "fill-foreground";
              return (
                <g key={n}>
                  <circle cx={x} cy={y} r={20} className={fill} strokeWidth={2} />
                  <text x={x} y={y + 5} textAnchor="middle" className={`text-sm font-bold ${tcol}`}>{n}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
      caption={(s) => (
        <div className="space-y-1 font-mono">
          <div>{s.msg}</div>
          <div>queue = [{s.queue.join(", ")}]  visited = [{s.visited.join(", ")}]</div>
        </div>
      )}
    />
  );
}

export const bfsContent: LessonContent = {
  explanation: {
    en: "Breadth-First Search (BFS) explores a graph level by level: visit the start node, then all of its neighbors, then all of THEIR neighbors, and so on. The key data structure is a QUEUE: when you visit a node, you enqueue its unvisited neighbors.\n\nBecause BFS expands in concentric rings, it finds the SHORTEST path (in number of edges) on an unweighted graph. Time complexity is O(V + E) where V is the number of vertices and E the number of edges; space is O(V) for the visited set and queue.",
    ar: "البحث العرضي (BFS) يستكشف الرسم البياني مستوى بمستوى مستخدمًا طابورًا. يجد أقصر مسار في الرسم غير الموزون. التعقيد O(V + E).",
  },
  keyPoints: [
    { en: "Uses a queue (FIFO).", ar: "يستخدم طابور FIFO." },
    { en: "Finds shortest path on unweighted graphs.", ar: "يجد أقصر مسار في الرسوم غير الموزونة." },
    { en: "Time: O(V + E), Space: O(V).", ar: "الزمن O(V + E)، المكان O(V)." },
    { en: "Useful for level-order tree traversal, web crawling.", ar: "يُستخدم في المرور على الأشجار وزحف الويب." },
  ],
  visual: <GraphViz traversal={bfsSteps} />,
  code: [
    { lang: "Python", body: "from collections import deque\n\ndef bfs(graph, start):\n    visited, q = {start}, deque([start])\n    order = []\n    while q:\n        node = q.popleft()\n        order.append(node)\n        for nb in graph[node]:\n            if nb not in visited:\n                visited.add(nb)\n                q.append(nb)\n    return order" },
    { lang: "JavaScript", body: "function bfs(graph, start) {\n  const visited = new Set([start]);\n  const q = [start];\n  const order = [];\n  while (q.length) {\n    const node = q.shift();\n    order.push(node);\n    for (const nb of graph[node]) if (!visited.has(nb)) { visited.add(nb); q.push(nb); }\n  }\n  return order;\n}" },
  ],
  quizXp: 45,
  quiz: [
    { q: "BFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Tree"], correct: 1 },
    { q: "BFS finds the shortest path when edges are…", options: ["Negative", "Weighted", "Unweighted", "Directed"], correct: 2 },
    { q: "Time complexity of BFS?", options: ["O(V)", "O(E)", "O(V + E)", "O(V²)"], correct: 2 },
    { q: "BFS explores nodes…", options: ["Depth first", "Level by level", "Randomly", "Right to left"], correct: 1 },
    { q: "Common BFS application?", options: ["Quick sort", "Shortest path on unweighted graphs", "Hashing", "Compression"], correct: 1 },
  ],
};
