import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function StackViz() {
  const [stack, setStack] = useState<number[]>([3, 7, 1]);
  const [last, setLast] = useState<string>("");
  function push() { const v = Math.floor(Math.random() * 90 + 10); setStack([...stack, v]); setLast(`push(${v})`); }
  function pop() { if (!stack.length) return; const v = stack[stack.length - 1]; setStack(stack.slice(0, -1)); setLast(`pop() → ${v}`); }
  function peek() { if (!stack.length) return; setLast(`peek() → ${stack[stack.length - 1]}`); }
  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-1.5 min-h-[240px] justify-end">
        {stack.length === 0 && <div className="text-sm text-muted-foreground italic">(empty stack)</div>}
        {[...stack].reverse().map((v, i) => (
          <div key={`${i}-${v}`} className={`w-28 h-12 rounded-lg border-2 flex items-center justify-center font-mono font-bold ${i === 0 ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"}`}>
            {v}{i === 0 && <span className="ms-2 text-[10px] text-muted-foreground">← top</span>}
          </div>
        ))}
        <div className="w-32 h-2 bg-muted-foreground/30 rounded-full mt-1" />
      </div>
      <div className="text-center text-xs font-mono text-muted-foreground">{last || "Operations apply to the TOP only."}</div>
      <div className="flex gap-2 justify-center">
        <button onClick={push} className="rounded-lg bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold">push()</button>
        <button onClick={pop} disabled={!stack.length} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-40">pop()</button>
        <button onClick={peek} disabled={!stack.length} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-40">peek()</button>
        <button onClick={() => { setStack([]); setLast(""); }} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">clear</button>
      </div>
    </div>
  );
}

export const stackContent: LessonContent = {
  explanation: {
    en: "A Stack is a Last-In-First-Out (LIFO) data structure. Imagine a stack of plates: you can only add or remove from the top. The three core operations are push (add to top), pop (remove from top), and peek (look at the top without removing it) — all O(1).\n\nStacks power function calls (the 'call stack'), undo history in editors, expression evaluation, backtracking algorithms, and depth-first search.",
    ar: "المكدّس بنية LIFO (آخر داخل أول خارج). تخيّل صحونًا مكدسة: تضيف وتحذف من الأعلى فقط. العمليات الأساسية push وpop وpeek بزمن O(1). يُستخدم في استدعاء الدوال، التراجع، تقييم التعابير، وDFS.",
  },
  keyPoints: [
    { en: "LIFO order: last in, first out.", ar: "ترتيب LIFO." },
    { en: "push/pop/peek are O(1).", ar: "العمليات الأساسية O(1)." },
    { en: "Uses an array or linked list internally.", ar: "تُبنى داخليًا من مصفوفة أو قائمة متّصلة." },
    { en: "Powers function calls, undo, DFS, parsing.", ar: "تشغّل استدعاء الدوال والتراجع وDFS." },
  ],
  visual: <StackViz />,
  code: [
    { lang: "Python", body: "stack = []\nstack.append(10)   # push\nstack.append(20)\nstack.append(30)\ntop = stack[-1]    # peek -> 30\nstack.pop()        # -> 30\nprint(stack)       # [10, 20]" },
    { lang: "JavaScript", body: "class Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }\n  pop()   { return this.items.pop(); }\n  peek()  { return this.items[this.items.length - 1]; }\n  get size() { return this.items.length; }\n}" },
  ],
  quizXp: 30,
  quiz: [
    { q: "Stack follows which order?", options: ["FIFO", "LIFO", "Random", "Sorted"], correct: 1 },
    { q: "Which operation removes the top element?", options: ["push()", "pop()", "peek()", "shift()"], correct: 1 },
    { q: "Time complexity of push and pop?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0 },
    { q: "Which problem is naturally solved with a stack?", options: ["Shortest path", "Matching parentheses", "Sorting", "Hashing"], correct: 1 },
    { q: "peek() does what?", options: ["Removes the top", "Returns the top without removing", "Reverses the stack", "Doubles the stack"], correct: 1 },
  ],
};
