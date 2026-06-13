import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function LoopTrace() {
  const [step, setStep] = useState(0);
  const trace = [
    { i: 0, sum: 0, note: "i=0, sum=0 → enter loop" },
    { i: 1, sum: 1, note: "sum += 1 → sum=1" },
    { i: 2, sum: 3, note: "sum += 2 → sum=3" },
    { i: 3, sum: 6, note: "sum += 3 → sum=6" },
    { i: 4, sum: 10, note: "sum += 4 → sum=10" },
    { i: 5, sum: 10, note: "i=5 → exit loop. Final sum=10" },
  ];
  const cur = trace[step];
  return (
    <div className="space-y-4">
      <pre className="rounded-xl bg-code-bg p-4 text-sm font-mono text-emerald-200 overflow-x-auto">
{`sum = 0
for i in range(1, 5):
    sum += i
print(sum)`}
      </pre>
      <div className="rounded-xl border border-border bg-elevated p-4">
        <div className="flex justify-between text-sm font-mono">
          <span>i = <span className="text-primary font-bold">{cur.i}</span></span>
          <span>sum = <span className="text-primary font-bold">{cur.sum}</span></span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{cur.note}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="flex-1 rounded-lg border border-border bg-card py-2 text-sm font-semibold disabled:opacity-40">← Prev</button>
        <button onClick={() => setStep(Math.min(trace.length - 1, step + 1))} disabled={step === trace.length - 1} className="flex-1 rounded-lg bg-gradient-primary text-primary-foreground py-2 text-sm font-semibold disabled:opacity-40">Next →</button>
      </div>
      <p className="text-xs text-center text-muted-foreground">Step {step + 1} / {trace.length}</p>
    </div>
  );
}

export const programmingBasicsContent: LessonContent = {
  explanation: {
    en: "Programming is just instructing a computer step by step. Three building blocks cover almost everything you'll ever write:\n\n• Variables — named boxes that hold values that can change.\n• Conditions (if / else) — branches that pick which code runs based on a boolean test.\n• Loops (for / while) — repeat a block until a condition stops it.\n\nPseudocode is plain-English programming used to design an algorithm before writing real code. Once your pseudocode is correct, translating it into Python, JavaScript, or C++ is mechanical.",
    ar: "البرمجة هي إعطاء الحاسوب تعليمات خطوة بخطوة. ثلاثة عناصر أساسية تغطي كل ما تكتبه تقريبًا:\n\n• المتغيرات — صناديق مسمّاة تحمل قيمًا قابلة للتغيير.\n• الشروط (if / else) — تفرّعات تختار الكود الذي يُنفَّذ بناءً على اختبار منطقي.\n• الحلقات (for / while) — تكرار كتلة حتى يتوقف الشرط.\n\nالكود الوهمي هو برمجة بلغة بشرية تُستخدم لتصميم الخوارزمية قبل كتابة الكود الفعلي.",
  },
  keyPoints: [
    { en: "Variables store values that change as the program runs.", ar: "المتغيرات تخزّن القيم المتغيّرة أثناء التشغيل." },
    { en: "if/else branches based on a boolean test.", ar: "if/else تتفرّع بناءً على اختبار منطقي." },
    { en: "for/while loops repeat code until a condition stops them.", ar: "for/while تكرّر الكود حتى يتوقف الشرط." },
    { en: "Pseudocode lets you design before you implement.", ar: "الكود الوهمي يسمح بالتصميم قبل التنفيذ." },
  ],
  visual: <LoopTrace />,
  code: [
    { lang: "Pseudocode", body: "set sum to 0\nfor each i from 1 to 4:\n    add i to sum\nprint sum" },
    { lang: "Python", body: "sum = 0\nfor i in range(1, 5):\n    sum += i\nprint(sum)  # 10" },
    { lang: "JavaScript", body: "let sum = 0;\nfor (let i = 1; i <= 4; i++) {\n  sum += i;\n}\nconsole.log(sum); // 10" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What is a variable?", options: ["A fixed number", "A named container for a value that can change", "A type of loop", "A compiler"], correct: 1 },
    { q: "Which keyword runs code only when a condition is true?", options: ["for", "while", "if", "return"], correct: 2 },
    { q: "After running: sum=0; for i in 1..3: sum+=i — what is sum?", options: ["3", "6", "9", "0"], correct: 1, explain: "1+2+3 = 6." },
    { q: "What is the purpose of pseudocode?", options: ["To run faster than real code", "To plan algorithm logic in plain language", "To replace comments", "To compile programs"], correct: 1 },
    { q: "Which loop is best when you don't know how many iterations you need in advance?", options: ["for", "while", "do-once", "switch"], correct: 1, explain: "while loops on a condition until it becomes false." },
  ],
};
