import type { LessonContent } from "@/components/LessonShell";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const ARR = [12, 5, 8, 23, 7, 4, 19, 16];

function LinearSearchViz() {
  const [target, setTarget] = useState(23);
  const [i, setI] = useState(-1);
  const [done, setDone] = useState(false);
  function step() {
    if (done) return;
    const next = i + 1;
    if (next >= ARR.length) { setDone(true); return; }
    setI(next);
    if (ARR[next] === target) setDone(true);
  }
  function reset() { setI(-1); setDone(false); }
  const foundAt = done && i >= 0 && ARR[i] === target ? i : -1;
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold">Target:</label>
        <select value={target} onChange={(e) => { setTarget(Number(e.target.value)); reset(); }}
          className="rounded-lg border border-border bg-card px-2 py-1 text-sm">
          {[23, 7, 100, 4].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <Button size="sm" onClick={step} disabled={done}>Next step</Button>
        <Button size="sm" variant="outline" onClick={reset}>Reset</Button>
      </div>
      <div className="flex gap-1.5 flex-wrap">
        {ARR.map((v, idx) => {
          let cls = "bg-card border-border";
          if (foundAt === idx) cls = "bg-emerald-500/20 border-emerald-500";
          else if (idx === i) cls = "bg-primary/15 border-primary";
          else if (idx < i) cls = "bg-muted text-muted-foreground border-border";
          return (
            <div key={idx} className={`h-12 w-12 rounded-xl border-2 grid place-items-center font-mono font-bold ${cls}`}>
              {v}
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        {!done && i < 0 && "Click Next step to begin scanning."}
        {!done && i >= 0 && `Comparing index ${i} (value ${ARR[i]}) to target ${target}…`}
        {done && foundAt >= 0 && `✓ Found ${target} at index ${foundAt} after ${foundAt + 1} comparisons.`}
        {done && foundAt < 0 && `✗ ${target} is not in the array (${ARR.length} comparisons).`}
      </p>
    </div>
  );
}

export const linearSearchContent: LessonContent = {
  explanation: {
    en: "Linear search is the simplest searching algorithm. Walk through the array from the start, comparing each element to the target. If you find it, return the index. If you reach the end without finding it, the value isn't there. Linear search works on any array — sorted or not — but it's slow on large inputs because in the worst case you must inspect every element.",
    ar: "البحث الخطي هو أبسط خوارزميات البحث. تمشي عبر المصفوفة من البداية مقارنةً كل عنصر بالهدف.",
  },
  keyPoints: [
    { en: "Worst & average time: O(n).", ar: "أسوأ ومتوسط الزمن: O(n)." },
    { en: "Best time: O(1) — target is the first element.", ar: "أفضل زمن: O(1)." },
    { en: "Space: O(1).", ar: "المكان: O(1)." },
    { en: "Works on unsorted data — no preprocessing needed.", ar: "يعمل على البيانات غير المرتّبة." },
  ],
  visual: <LinearSearchViz />,
  code: [
    { lang: "Python", body: "def linear_search(arr, target):\n    for i, value in enumerate(arr):\n        if value == target:\n            return i\n    return -1" },
    { lang: "JavaScript", body: "function linearSearch(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] === target) return i;\n  }\n  return -1;\n}" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What is the worst-case time complexity of linear search?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2 },
    { q: "Does linear search require the array to be sorted?", options: ["Yes, always", "No", "Only for numbers", "Only for strings"], correct: 1 },
    { q: "Best-case complexity (target is first element)?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2 },
    { q: "Space complexity of linear search?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2 },
    { q: "When does linear search return -1 (or 'not found')?", options: ["Halfway through", "After comparing every element", "Never", "Immediately"], correct: 1 },
  ],
};
