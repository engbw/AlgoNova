import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function QueueViz() {
  const [q, setQ] = useState<number[]>([3, 7, 1]);
  const [last, setLast] = useState("");
  function enqueue() { const v = Math.floor(Math.random() * 90 + 10); setQ([...q, v]); setLast(`enqueue(${v})`); }
  function dequeue() { if (!q.length) return; const v = q[0]; setQ(q.slice(1)); setLast(`dequeue() → ${v}`); }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-1.5 min-h-[80px]">
        <span className="text-xs font-bold text-muted-foreground">front →</span>
        {q.length === 0 && <span className="text-sm italic text-muted-foreground">(empty)</span>}
        {q.map((v, i) => (
          <div key={`${i}-${v}`} className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center font-mono font-bold ${i === 0 ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : i === q.length - 1 ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"}`}>{v}</div>
        ))}
        <span className="text-xs font-bold text-muted-foreground">← back</span>
      </div>
      <div className="text-center text-xs font-mono text-muted-foreground">{last || "Enqueue adds at back. Dequeue removes from front."}</div>
      <div className="flex gap-2 justify-center">
        <button onClick={enqueue} className="rounded-lg bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold">enqueue()</button>
        <button onClick={dequeue} disabled={!q.length} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-40">dequeue()</button>
        <button onClick={() => { setQ([]); setLast(""); }} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">clear</button>
      </div>
    </div>
  );
}

export const queueContent: LessonContent = {
  explanation: {
    en: "A Queue is a First-In-First-Out (FIFO) data structure — like a line at a checkout: the first person to arrive is the first to leave. The two main operations are enqueue (add at the back) and dequeue (remove from the front), both O(1) when implemented with a linked list or a circular buffer.\n\nQueues drive Breadth-First Search, task schedulers, message brokers, printer spoolers, and request buffers.",
    ar: "الطابور بنية FIFO (أول داخل أول خارج). enqueue يضيف في النهاية وdequeue يحذف من البداية بزمن O(1). يُستخدم في BFS وجدولة المهام وطوابير الرسائل.",
  },
  keyPoints: [
    { en: "FIFO order.", ar: "ترتيب FIFO." },
    { en: "enqueue/dequeue are O(1) with the right backing store.", ar: "O(1) باستخدام البنية المناسبة." },
    { en: "Variants: deque, priority queue, circular queue.", ar: "أنواع: deque، طابور أولوية، طابور دائري." },
    { en: "Used by BFS, schedulers, and buffers.", ar: "يُستخدم في BFS والجدولة والتخزين المؤقت." },
  ],
  visual: <QueueViz />,
  code: [
    { lang: "Python", body: "from collections import deque\nq = deque()\nq.append(10)        # enqueue\nq.append(20)\nq.append(30)\nfront = q.popleft() # dequeue -> 10\nprint(q)            # deque([20, 30])" },
    { lang: "JavaScript", body: "class Queue {\n  constructor() { this.items = []; }\n  enqueue(x) { this.items.push(x); }\n  dequeue()   { return this.items.shift(); }\n  get front() { return this.items[0]; }\n  get size()  { return this.items.length; }\n}" },
  ],
  quizXp: 30,
  quiz: [
    { q: "Queue order is…", options: ["LIFO", "FIFO", "Random", "Reverse"], correct: 1 },
    { q: "Which algorithm is built on a queue?", options: ["DFS", "BFS", "Quick Sort", "Binary Search"], correct: 1 },
    { q: "enqueue adds at the…", options: ["Front", "Back", "Middle", "Top"], correct: 1 },
    { q: "Best time complexity for dequeue with a proper implementation?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0 },
    { q: "A real-world example of a queue?", options: ["Browser back button", "Print job spooler", "Function calls", "Undo history"], correct: 1 },
  ],
};
