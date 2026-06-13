import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function TruthTable() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const Cell = ({ on, label }: { on: boolean; label: string }) => (
    <div className={`rounded-xl p-3 text-center text-sm font-semibold border ${on ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-600 dark:text-emerald-300" : "bg-muted border-border text-muted-foreground"}`}>
      {label}: {on ? "TRUE" : "FALSE"}
    </div>
  );
  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button onClick={() => setA(!a)} className={`flex-1 rounded-xl py-3 font-bold border-2 transition ${a ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"}`}>A = {a ? "TRUE" : "FALSE"}</button>
        <button onClick={() => setB(!b)} className={`flex-1 rounded-xl py-3 font-bold border-2 transition ${b ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"}`}>B = {b ? "TRUE" : "FALSE"}</button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Cell on={a && b} label="A AND B" />
        <Cell on={a || b} label="A OR B" />
        <Cell on={!a} label="NOT A" />
        <Cell on={a !== b} label="A XOR B" />
      </div>
      <p className="text-xs text-muted-foreground text-center">Toggle A and B to see how each boolean operator behaves.</p>
    </div>
  );
}

export const logicBasicsContent: LessonContent = {
  explanation: {
    en: "Boolean logic is the foundation of every program. Every condition, comparison, and decision boils down to TRUE or FALSE. The three core operators are AND (both must be true), OR (at least one true), and NOT (flip the value). XOR returns true when exactly one input is true. A truth table lists every combination of inputs and the resulting output — this is how engineers prove a logical expression is correct.",
    ar: "المنطق البولياني هو أساس كل برنامج. كل شرط ومقارنة وقرار يُختصر إلى صواب أو خطأ. العمليات الثلاث الأساسية هي AND (الكل صواب)، OR (واحد على الأقل صواب)، NOT (عكس القيمة). XOR ترجع صواب عندما يكون مدخل واحد فقط صواب. جدول الحقيقة يعرض كل التراكيب الممكنة ونتيجتها — وهكذا يُثبت المهندسون صحة التعبير المنطقي.",
  },
  keyPoints: [
    { en: "AND returns true only when both operands are true.", ar: "AND ترجع صواب فقط عندما يكون الطرفان صواب." },
    { en: "OR returns true when at least one operand is true.", ar: "OR ترجع صواب عندما يكون طرف واحد على الأقل صواب." },
    { en: "NOT flips true ↔ false.", ar: "NOT تعكس القيمة." },
    { en: "Truth tables enumerate every possible input combination.", ar: "جداول الحقيقة تُعدِّد كل التراكيب الممكنة." },
  ],
  visual: <TruthTable />,
  code: [
    { lang: "Python", body: "a, b = True, False\nprint(a and b)  # False\nprint(a or b)   # True\nprint(not a)    # False" },
    { lang: "JavaScript", body: "const a = true, b = false;\nconsole.log(a && b); // false\nconsole.log(a || b); // true\nconsole.log(!a);     // false" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What is the result of TRUE AND FALSE?", options: ["TRUE", "FALSE", "Undefined", "Error"], correct: 1, explain: "AND requires both operands to be true." },
    { q: "Which operator returns TRUE if at least one operand is TRUE?", options: ["AND", "OR", "NOT", "XOR"], correct: 1 },
    { q: "NOT TRUE evaluates to…", options: ["TRUE", "FALSE", "Either", "Null"], correct: 1 },
    { q: "How many rows does a truth table for 3 boolean inputs have?", options: ["3", "6", "8", "9"], correct: 2, explain: "2^3 = 8 combinations." },
    { q: "XOR(TRUE, TRUE) is…", options: ["TRUE", "FALSE", "Error", "Null"], correct: 1, explain: "XOR is true only when inputs differ." },
  ],
};
