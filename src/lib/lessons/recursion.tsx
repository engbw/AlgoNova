import type { LessonContent } from "@/components/LessonShell";
import { useState } from "react";
import { Button } from "@/components/ui/button";

function FactorialCallStack() {
  const [n, setN] = useState(4);
  const stack: { call: string; result?: number }[] = [];
  for (let i = n; i >= 1; i--) stack.push({ call: `factorial(${i})` });
  stack.push({ call: "return 1 (base case)", result: 1 });
  let acc = 1;
  for (let i = 1; i <= n; i++) { acc *= i; stack.push({ call: `factorial(${i}) returns ${acc}`, result: acc }); }
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold">n =</label>
        <input type="range" min={1} max={6} value={n} onChange={(e) => setN(Number(e.target.value))} className="flex-1" />
        <span className="font-mono text-sm w-6 text-end">{n}</span>
      </div>
      <ol className="rounded-2xl border border-border bg-muted/30 p-4 space-y-1.5 font-mono text-xs">
        {stack.map((s, i) => (
          <li key={i} className={s.result !== undefined ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}>
            <span className="inline-block w-6 text-muted-foreground">{i + 1}.</span> {s.call}
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">Recursive calls stack up until the base case, then unwind multiplying each result.</p>
    </div>
  );
}

export const recursionContent: LessonContent = {
  explanation: {
    en: "Recursion is when a function calls itself to solve a smaller version of the same problem. Every recursive function needs two things: a base case that stops the recursion, and a recursive step that moves closer to that base case. Classic examples include factorial, Fibonacci, tree traversal, and divide-and-conquer algorithms like merge sort.",
    ar: "الاستدعاء الذاتي هو أن تستدعي الدالة نفسها لحل نسخة أصغر من المشكلة. كل دالة استدعاء ذاتي تحتاج إلى حالة أساس توقف الاستدعاء، وخطوة تقربها من تلك الحالة.",
  },
  keyPoints: [
    { en: "Every recursion needs a base case — otherwise it loops forever.", ar: "كل استدعاء ذاتي يحتاج إلى حالة أساس." },
    { en: "Each call adds a frame to the call stack — too deep ⇒ stack overflow.", ar: "كل استدعاء يضيف إطارًا إلى المكدّس." },
    { en: "Some recursive problems can be rewritten as loops (tail recursion).", ar: "بعض مشاكل الاستدعاء يمكن كتابتها بحلقات." },
    { en: "Recursion shines for tree/graph traversal and divide-and-conquer.", ar: "الاستدعاء الذاتي مفيد للأشجار والرسوم البيانية." },
  ],
  visual: <FactorialCallStack />,
  code: [
    { lang: "Python", body: "def factorial(n):\n    if n <= 1:           # base case\n        return 1\n    return n * factorial(n - 1)  # recursive step" },
    { lang: "JavaScript", body: "function factorial(n) {\n  if (n <= 1) return 1;          // base case\n  return n * factorial(n - 1);   // recursive step\n}" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What must every recursive function have?", options: ["A loop", "A base case", "A class", "A global variable"], correct: 1 },
    { q: "What is `factorial(4)`?", options: ["12", "16", "24", "120"], correct: 2 },
    { q: "Too-deep recursion typically causes…", options: ["A syntax error", "A stack overflow", "Faster code", "A type error"], correct: 1 },
    { q: "Tail recursion can often be converted to…", options: ["Hashing", "A loop", "A class", "A graph"], correct: 1 },
    { q: "Which problem fits recursion most naturally?", options: ["Tree traversal", "Sum two numbers", "Print a string", "Read a file"], correct: 0 },
  ],
};
