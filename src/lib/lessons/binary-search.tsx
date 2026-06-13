import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function BinarySearchViz() {
  const arr = [3, 7, 12, 18, 23, 29, 34, 41, 50, 67, 78, 85];
  const [target, setTarget] = useState(34);
  const [lo, setLo] = useState(0);
  const [hi, setHi] = useState(arr.length - 1);
  const [found, setFound] = useState<number | null>(null);
  const [msg, setMsg] = useState("Press Step to begin.");
  const mid = Math.floor((lo + hi) / 2);
  const done = found !== null || lo > hi;

  function step() {
    if (done) return;
    if (arr[mid] === target) {
      setFound(mid);
      setMsg(`Found ${target} at index ${mid}!`);
    } else if (arr[mid] < target) {
      setLo(mid + 1);
      setMsg(`arr[${mid}]=${arr[mid]} < ${target}. Search right half.`);
    } else {
      setHi(mid - 1);
      setMsg(`arr[${mid}]=${arr[mid]} > ${target}. Search left half.`);
    }
  }
  function reset(newTarget?: number) {
    setLo(0); setHi(arr.length - 1); setFound(null);
    setMsg("Press Step to begin.");
    if (newTarget !== undefined) setTarget(newTarget);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 justify-center">
        {arr.map((v, i) => {
          let cls = "border-border bg-card text-muted-foreground";
          if (found === i) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 scale-110";
          else if (i < lo || i > hi) cls = "border-border bg-muted/30 text-muted-foreground/40 line-through";
          else if (i === mid && !done) cls = "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400 scale-110";
          else cls = "border-primary/40 bg-primary/5 text-primary";
          return (
            <div key={i} className={`w-12 h-12 rounded-lg border-2 flex flex-col items-center justify-center text-sm font-mono font-bold transition-all ${cls}`}>
              {v}
              <span className="text-[9px] opacity-60">[{i}]</span>
            </div>
          );
        })}
      </div>
      <div className="rounded-xl bg-elevated border border-border p-3 text-center text-sm">
        <div className="flex justify-around font-mono text-xs">
          <span>lo=<b className="text-primary">{lo}</b></span>
          <span>mid=<b className="text-amber-600">{done ? "-" : mid}</b></span>
          <span>hi=<b className="text-primary">{hi}</b></span>
          <span>target=<b>{target}</b></span>
        </div>
        <p className="mt-2 text-muted-foreground text-xs">{msg}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={step} disabled={done} className="flex-1 rounded-lg bg-gradient-primary text-primary-foreground py-2 text-sm font-semibold disabled:opacity-40">Step</button>
        <button onClick={() => reset()} className="flex-1 rounded-lg border border-border bg-card py-2 text-sm font-semibold">Reset</button>
        <button onClick={() => reset(arr[Math.floor(Math.random() * arr.length)])} className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold">New target</button>
      </div>
    </div>
  );
}

export const binarySearchContent: LessonContent = {
  explanation: {
    en: "Binary Search finds an item in a sorted array by repeatedly cutting the search range in half. Compare the middle element to the target: if equal, done. If the middle is too small, throw away the left half. Too large? Throw away the right half. Each step doubles the speed — searching 1,000,000 items takes only ~20 comparisons. The array MUST be sorted; on unsorted data the algorithm is meaningless.",
    ar: "البحث الثنائي يجد عنصرًا في مصفوفة مرتّبة بتنصيف مجال البحث في كل خطوة. قارن العنصر الأوسط بالهدف: إن تساويا انتهينا. إن كان الأوسط أصغر تجاهل النصف الأيسر، وإن كان أكبر تجاهل النصف الأيمن. كل خطوة تضاعف السرعة — البحث في مليون عنصر يحتاج ~20 مقارنة فقط. المصفوفة يجب أن تكون مرتّبة.",
  },
  keyPoints: [
    { en: "Requires a sorted array.", ar: "تتطلّب مصفوفة مرتّبة." },
    { en: "Time complexity: O(log n).", ar: "التعقيد الزمني O(log n)." },
    { en: "Space complexity: O(1) iterative, O(log n) recursive.", ar: "التعقيد المكاني O(1) تكراريًا، O(log n) استدعائيًا." },
    { en: "Each step halves the remaining range.", ar: "كل خطوة تنصّف ما تبقّى من المجال." },
  ],
  visual: <BinarySearchViz />,
  code: [
    { lang: "Python", body: "def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target: return mid\n        if arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1" },
    { lang: "JavaScript", body: "function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}" },
  ],
  quizXp: 40,
  quiz: [
    { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correct: 1 },
    { q: "Binary search requires the array to be…", options: ["Empty", "Sorted", "Unique", "Of even length"], correct: 1 },
    { q: "Roughly how many comparisons does binary search need for 1,000,000 items?", options: ["~10", "~20", "~1,000", "~1,000,000"], correct: 1, explain: "log₂(1,000,000) ≈ 20." },
    { q: "If arr[mid] < target, which half do you keep?", options: ["Left", "Right", "Both", "Neither"], correct: 1 },
    { q: "What does binary search return when the target is not found (typical convention)?", options: ["0", "null", "-1", "Throws an error"], correct: 2 },
  ],
};
