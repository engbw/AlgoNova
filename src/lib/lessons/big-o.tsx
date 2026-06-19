import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function BigOPlayground() {
  const [n, setN] = useState(16);
  const rows: { name: string; calc: (n: number) => number; color: string }[] = [
    { name: "O(1)", calc: () => 1, color: "bg-emerald-500" },
    { name: "O(log n)", calc: (n) => Math.max(1, Math.log2(n)), color: "bg-teal-500" },
    { name: "O(n)", calc: (n) => n, color: "bg-sky-500" },
    { name: "O(n log n)", calc: (n) => n * Math.max(1, Math.log2(n)), color: "bg-violet-500" },
    { name: "O(n²)", calc: (n) => n * n, color: "bg-amber-500" },
    { name: "O(2ⁿ)", calc: (n) => Math.pow(2, Math.min(n, 20)), color: "bg-rose-500" },
  ];
  const max = Math.max(...rows.map((r) => r.calc(n)));
  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-muted-foreground">Input size n = {n}</label>
        <input type="range" min={1} max={64} value={n} onChange={(e) => setN(parseInt(e.target.value))} className="mt-2 w-full accent-primary" />
      </div>
      <div className="space-y-2">
        {rows.map((r) => {
          const val = r.calc(n);
          const pct = Math.min(100, (val / max) * 100);
          return (
            <div key={r.name}>
              <div className="flex justify-between text-xs font-mono mb-1"><span className="font-bold">{r.name}</span><span className="text-muted-foreground">{Math.round(val).toLocaleString()} ops</span></div>
              <div className="h-3 rounded-full bg-muted overflow-hidden"><div className={`h-full ${r.color} transition-all`} style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground text-center">Slide n and watch how each complexity class scales. Notice O(2ⁿ) explodes past n=20.</p>
    </div>
  );
}

export const bigOContent: LessonContent = {
  explanation: {
    en: "Big-O notation describes how an algorithm's running time (or memory) grows as the input size n grows. We ignore constants and lower-order terms and keep only the dominant factor. O(1) means the time does NOT depend on n. O(log n) doubles the input but adds just one more operation. O(n) scales linearly. O(n²) is what nested loops typically cost. O(2ⁿ) is exponential and quickly becomes unusable.\n\nWhy it matters: Big-O lets us reason about scalability BEFORE writing code. An O(n²) algorithm that works on 1,000 items will choke on 1,000,000. Choosing the right complexity class is often the difference between an app that feels instant and one that times out.",
    ar: "تَصِفُ تدوينة Big-O كيفية نمو زمن (أو ذاكرة) الخوارزمية مع زيادة حجم المدخلات n. نُهمل الثوابت ونحتفظ بأكبر حد. O(1) ثابت، O(log n) لوغاريتمي، O(n) خطي، O(n²) تربيعي، و O(2ⁿ) أُسّي يصبح بطيئًا جدًا بسرعة.",
  },
  keyPoints: [
    { en: "Big-O describes growth rate, not exact time.", ar: "Big-O يصف معدل النمو لا الزمن الفعلي." },
    { en: "Drop constants: O(2n) becomes O(n).", ar: "نُهمل الثوابت: O(2n) تصبح O(n)." },
    { en: "Keep only the dominant term.", ar: "نحتفظ بالحد المسيطر فقط." },
    { en: "Use it to compare algorithms before coding.", ar: "نستخدمه للمقارنة قبل التنفيذ." },
  ],
  visual: <BigOPlayground />,
  code: [
    { lang: "Python", body: "# O(1) — constant\nfirst = arr[0]\n\n# O(n) — linear\nfor x in arr:\n    print(x)\n\n# O(n^2) — nested loops\nfor i in arr:\n    for j in arr:\n        print(i, j)\n\n# O(log n) — halving\nlo, hi = 0, len(arr) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    hi = mid - 1" },
    { lang: "JavaScript", body: "// O(1)\nconst first = arr[0];\n\n// O(n)\nfor (const x of arr) console.log(x);\n\n// O(n^2)\nfor (const i of arr) for (const j of arr) console.log(i, j);" },
  ],
  quizXp: 40,
  quiz: [
    { q: "Which is the FASTEST growth rate?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], correct: 3 },
    { q: "An algorithm runs 3n + 7 steps. Its Big-O is…", options: ["O(3n)", "O(n + 7)", "O(n)", "O(1)"], correct: 2 },
    { q: "Two nested loops over n elements typically cost…", options: ["O(n)", "O(log n)", "O(n²)", "O(2ⁿ)"], correct: 2 },
    { q: "Which complexity class becomes impractical fastest?", options: ["O(n²)", "O(n log n)", "O(2ⁿ)", "O(n)"], correct: 2 },
    { q: "Why do we drop constants in Big-O?", options: ["They're hard to compute", "Hardware varies, growth rate doesn't", "Constants are always 1", "To make the formula shorter"], correct: 1 },
  ],
};
