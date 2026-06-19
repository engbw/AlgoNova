import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

type Step = { arr: number[]; lo: number; hi: number; pivot: number; i: number; msg: string };

function buildSteps(initial: number[]): Step[] {
  const a = [...initial];
  const steps: Step[] = [{ arr: [...a], lo: 0, hi: a.length - 1, pivot: -1, i: -1, msg: "Initial" }];
  function qs(lo: number, hi: number) {
    if (lo >= hi) return;
    const pivot = a[hi];
    steps.push({ arr: [...a], lo, hi, pivot: hi, i: lo - 1, msg: `pivot = ${pivot} (rightmost)` });
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      if (a[j] <= pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        steps.push({ arr: [...a], lo, hi, pivot: hi, i, msg: `${a[i]} ≤ pivot → swap into left side` });
      }
    }
    [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
    steps.push({ arr: [...a], lo, hi, pivot: i + 1, i, msg: `Place pivot at index ${i + 1}` });
    qs(lo, i); qs(i + 2, hi);
  }
  qs(0, a.length - 1);
  steps.push({ arr: [...a], lo: 0, hi: a.length - 1, pivot: -1, i: -1, msg: "Sorted ✓" });
  return steps;
}

function QuickSortViz() {
  const init = [7, 2, 1, 6, 8, 5, 3, 4];
  const steps = useMemo(() => buildSteps(init), []);
  const max = Math.max(...init);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="flex items-end justify-center gap-2 h-56">
          {s.arr.map((v, idx) => {
            let cls = "bg-primary/30";
            if (idx === s.pivot) cls = "bg-amber-500";
            else if (idx >= s.lo && idx <= s.hi) cls = "bg-primary/60";
            return (
              <div key={idx} className={`flex-1 max-w-[40px] rounded-t-lg ${cls} flex items-end justify-center pb-1 text-[10px] font-mono font-bold text-white`} style={{ height: `${(v / max) * 100}%` }}>{v}</div>
            );
          })}
        </div>
      )}
      caption={(s) => <span>{s.msg}</span>}
    />
  );
}

export const quickSortContent: LessonContent = {
  explanation: {
    en: "Quick Sort is another divide-and-conquer sort, but it works in place. Pick a PIVOT element, then partition the array so everything smaller goes left and everything larger goes right. Recursively quicksort the two halves. The partition step is O(n), and on average the pivot splits the array roughly in half, giving O(n log n).\n\nIts weakness: a bad pivot (e.g. always the smallest element on a sorted array) degenerates to O(n²). Real implementations randomize the pivot or use median-of-three to make the worst case astronomically unlikely.",
    ar: "الترتيب السريع تقسيم وقهر داخل المكان: اختر pivot، اقسم المصفوفة (أصغر شمالًا، أكبر يمينًا)، ثم كرّر. الزمن المتوسط O(n log n)، وأسوأ حالة O(n²) عند سوء اختيار pivot. غير مستقر لكن سريع في التطبيق الفعلي.",
  },
  keyPoints: [
    { en: "Average time: O(n log n).", ar: "زمن متوسط O(n log n)." },
    { en: "Worst case: O(n²) with bad pivots.", ar: "أسوأ حالة O(n²)." },
    { en: "In-place: O(log n) recursion stack.", ar: "داخل المكان: مكدّس استدعاء O(log n)." },
    { en: "Unstable but very cache-friendly.", ar: "غير مستقر لكنه صديق للذاكرة المؤقتة." },
  ],
  visual: <QuickSortViz />,
  code: [
    { lang: "Python", body: "def quick_sort(arr, lo=0, hi=None):\n    if hi is None: hi = len(arr) - 1\n    if lo >= hi: return\n    pivot = arr[hi]\n    i = lo - 1\n    for j in range(lo, hi):\n        if arr[j] <= pivot:\n            i += 1\n            arr[i], arr[j] = arr[j], arr[i]\n    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]\n    quick_sort(arr, lo, i)\n    quick_sort(arr, i + 2, hi)" },
    { lang: "JavaScript", body: "function quickSort(a, lo = 0, hi = a.length - 1) {\n  if (lo >= hi) return a;\n  const pivot = a[hi];\n  let i = lo - 1;\n  for (let j = lo; j < hi; j++)\n    if (a[j] <= pivot) { i++; [a[i], a[j]] = [a[j], a[i]]; }\n  [a[i + 1], a[hi]] = [a[hi], a[i + 1]];\n  quickSort(a, lo, i); quickSort(a, i + 2, hi);\n  return a;\n}" },
  ],
  quizXp: 45,
  quiz: [
    { q: "Average time complexity of Quick Sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], correct: 1 },
    { q: "Worst-case time complexity?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], correct: 1 },
    { q: "Quick Sort sorts…", options: ["With O(n) extra memory", "In place", "Only linked lists", "Only sorted input"], correct: 1 },
    { q: "How is the worst case typically avoided in practice?", options: ["Always pick first element", "Random or median-of-three pivot", "Sort the array first", "Use a queue"], correct: 1 },
    { q: "Is Quick Sort stable?", options: ["Always", "Never (typical implementation)", "Only for integers", "Only when sorted"], correct: 1 },
  ],
};
