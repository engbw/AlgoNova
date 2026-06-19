import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

const GRAPH: Record<string, string[]> = {
  A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"], E: ["B", "F"], F: ["C", "E", "G"], G: ["F"],
};
const POS: Record<string, [number, number]> = { A: [200, 40], B: [100, 110], C: [300, 110], D: [40, 190], E: [160, 190], F: [300, 190], G: [380, 260] };

type Step = { visited: string[]; stack: string[]; current?: string; msg: string };

function dfsSteps(start: string): Step[] {
  const visited: string[] = [];
  const stack: string[] = [start];
  const steps: Step[] = [{ visited: [], stack: [start], msg: `Push ${start}` }];
  while (stack.length) {
    const cur = stack.pop()!;
    if (visited.includes(cur)) continue;
    visited.push(cur);
    steps.push({ visited: [...visited], stack: [...stack], current: cur, msg: `Visit ${cur}` });
    for (const nb of [...GRAPH[cur]].reverse()) if (!visited.includes(nb)) stack.push(nb);
    steps.push({ visited: [...visited], stack: [...stack], current: cur, msg: `Push unvisited neighbors of ${cur}` });
  }
  steps.push({ visited: [...visited], stack: [], msg: "Done" });
  return steps;
}

function DfsViz() {
  const steps = useMemo(() => dfsSteps("A"), []);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="mx-auto" style={{ maxWidth: 440 }}>
          <svg viewBox="0 0 440 300" className="w-full h-72">
            {Object.entries(GRAPH).map(([n, ns]) => ns.filter((m) => m > n).map((m) => (
              <line key={`${n}-${m}`} x1={POS[n][0]} y1={POS[n][1]} x2={POS[m][0]} y2={POS[m][1]} className="stroke-muted-foreground/40" strokeWidth={1.5} />
            )))}
            {Object.entries(POS).map(([n, [x, y]]) => {
              const isCur = s.current === n;
              const isVisited = s.visited.includes(n);
              const inS = s.stack.includes(n);
              const fill = isCur ? "fill-amber-500" : isVisited ? "fill-emerald-500" : inS ? "fill-primary" : "fill-card stroke-border";
              const tcol = isCur || isVisited || inS ? "fill-white" : "fill-foreground";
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
          <div>stack = [{s.stack.join(", ")}]  visited = [{s.visited.join(", ")}]</div>
        </div>
      )}
    />
  );
}

export const dfsContent: LessonContent = {
  explanation: {
    en: "Depth-First Search (DFS) goes as DEEP as possible along each path before backtracking. It uses a STACK — either an explicit one in iterative code, or the call stack via recursion. Visit a node, mark it seen, then recurse into one neighbor at a time.\n\nDFS is the foundation of many graph algorithms: cycle detection, topological sort, finding connected components, solving mazes, and generating spanning trees. Time complexity O(V + E), space O(V) for the stack and visited set.",
    ar: "البحث العمقي (DFS) يتعمّق في كل مسار قبل التراجع. يستخدم مكدّسًا (أو الاستدعاء الذاتي). يُستخدم في كشف الدورات، الترتيب الطوبولوجي، والمكوّنات المتصلة. التعقيد O(V + E).",
  },
  keyPoints: [
    { en: "Uses a stack (or recursion).", ar: "يستخدم مكدّسًا أو استدعاء ذاتي." },
    { en: "Goes deep before wide.", ar: "يتعمّق قبل التوسّع." },
    { en: "Time: O(V + E).", ar: "الزمن O(V + E)." },
    { en: "Powers cycle detection, topo sort, components.", ar: "أساس لكشف الدورات والترتيب الطوبولوجي." },
  ],
  visual: <DfsViz />,
  code: [
    { lang: "Python", body: "def dfs(graph, start, visited=None, order=None):\n    if visited is None: visited, order = set(), []\n    visited.add(start)\n    order.append(start)\n    for nb in graph[start]:\n        if nb not in visited:\n            dfs(graph, nb, visited, order)\n    return order" },
    { lang: "JavaScript", body: "function dfs(graph, start, visited = new Set(), order = []) {\n  visited.add(start);\n  order.push(start);\n  for (const nb of graph[start]) if (!visited.has(nb)) dfs(graph, nb, visited, order);\n  return order;\n}" },
  ],
  quizXp: 45,
  quiz: [
    { q: "DFS uses which data structure?", options: ["Queue", "Stack (or recursion)", "Heap", "Hash map"], correct: 1 },
    { q: "DFS explores nodes…", options: ["Level by level", "Deep before wide", "Randomly", "Reverse order"], correct: 1 },
    { q: "Time complexity of DFS?", options: ["O(V)", "O(V + E)", "O(V²)", "O(V log V)"], correct: 1 },
    { q: "Which problem is naturally solved with DFS?", options: ["Shortest path on unweighted graph", "Topological sort", "Hashing", "Sorting"], correct: 1 },
    { q: "Recursive DFS depth is bounded by…", options: ["E", "Longest path length", "V²", "1"], correct: 1 },
  ],
};
