import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

type Step = { arr: number[]; lo: number; hi: number; msg: string };

function buildSteps(initial: number[]): Step[] {
  const steps: Step[] = [{ arr: [...initial], lo: 0, hi: initial.length - 1, msg: "Initial array" }];
  const arr = [...initial];
  function ms(lo: number, hi: number) {
    if (lo >= hi) return;
    const mid = (lo + hi) >> 1;
    steps.push({ arr: [...arr], lo, hi, msg: `Split [${lo}..${hi}] at ${mid}` });
    ms(lo, mid); ms(mid + 1, hi);
    const merged: number[] = [];
    let i = lo, j = mid + 1;
    while (i <= mid && j <= hi) merged.push(arr[i] <= arr[j] ? arr[i++] : arr[j++]);
    while (i <= mid) merged.push(arr[i++]);
    while (j <= hi) merged.push(arr[j++]);
    for (let k = 0; k < merged.length; k++) arr[lo + k] = merged[k];
    steps.push({ arr: [...arr], lo, hi, msg: `Merged [${lo}..${hi}]` });
  }
  ms(0, arr.length - 1);
  steps.push({ arr: [...arr], lo: 0, hi: arr.length - 1, msg: "Sorted ✓" });
  return steps;
}

function MergeSortViz() {
  const init = [38, 27, 43, 3, 9, 82, 10];
  const steps = useMemo(() => buildSteps(init), []);
  const max = Math.max(...init);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <div className="flex items-end justify-center gap-1.5 h-56">
          {s.arr.map((v, i) => {
            const active = i >= s.lo && i <= s.hi;
            return (
              <div key={i} className={`flex-1 max-w-[40px] rounded-t-lg ${active ? "bg-primary" : "bg-primary/20"} flex items-end justify-center pb-1 text-[10px] font-mono font-bold text-white`} style={{ height: `${(v / max) * 100}%` }}>{v}</div>
            );
          })}
        </div>
      )}
      caption={(s) => <span>{s.msg}</span>}
    />
  );
}

export const mergeSortContent: LessonContent = {
  explanation: {
    en: "Merge Sort is a classic divide-and-conquer algorithm. It recursively splits the array in halves until each piece has one element (already sorted), then MERGES adjacent sorted pieces back together. Merging two sorted arrays of total size n takes O(n) time, and there are log n levels of splitting — giving an overall O(n log n) running time.\n\nMerge sort is STABLE (equal elements keep their relative order) and predictable: its worst case is also O(n log n). The downside is O(n) extra memory for the merge buffer.",
    ar: "ترتيب الدمج: قسّم المصفوفة لنصفين بشكل تكراري حتى الحجم 1 ثم ادمج. الدمج O(n) والتقسيمات log n مستوى، فالتعقيد O(n log n) في كل الحالات. مستقر لكنه يستخدم ذاكرة إضافية O(n).",
  },
  keyPoints: [
    { en: "Divide-and-conquer algorithm.", ar: "تقسيم وقهر." },
    { en: "Time: O(n log n) in all cases.", ar: "الزمن O(n log n) دائمًا." },
    { en: "Space: O(n) auxiliary.", ar: "المكان: O(n) إضافي." },
    { en: "Stable: preserves equal-element order.", ar: "مستقر." },
  ],
  visual: <MergeSortViz />,
  code: [
    { lang: "Python", body: "def merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    L = merge_sort(arr[:mid])\n    R = merge_sort(arr[mid:])\n    return merge(L, R)\n\ndef merge(L, R):\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: out.append(L[i]); i += 1\n        else:            out.append(R[j]); j += 1\n    out.extend(L[i:]); out.extend(R[j:])\n    return out" },
    { lang: "JavaScript", body: "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = arr.length >> 1;\n  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));\n}\nfunction merge(L, R) {\n  const out = []; let i = 0, j = 0;\n  while (i < L.length && j < R.length) out.push(L[i] <= R[j] ? L[i++] : R[j++]);\n  return [...out, ...L.slice(i), ...R.slice(j)];\n}" },
  ],
  quizXp: 40,
  quiz: [
    { q: "Merge Sort uses which paradigm?", options: ["Greedy", "Divide and conquer", "Dynamic programming", "Brute force"], correct: 1 },
    { q: "Time complexity of merge sort (all cases)?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], correct: 1 },
    { q: "Auxiliary space used by the merge step?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2 },
    { q: "Merge Sort is…", options: ["Stable", "Unstable", "Sometimes stable", "In-place only"], correct: 0 },
    { q: "Each merge of two sorted halves costs…", options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"], correct: 1 },
  ],
};
