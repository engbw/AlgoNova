import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function LinkedListViz() {
  const [list, setList] = useState<number[]>([10, 25, 7, 42]);
  function prepend() { setList([Math.floor(Math.random() * 90 + 10), ...list]); }
  function append()  { setList([...list, Math.floor(Math.random() * 90 + 10)]); }
  function removeAt(i: number) { setList(list.filter((_, idx) => idx !== i)); }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-1">
        <div className="text-xs font-bold text-muted-foreground">head →</div>
        {list.map((v, i) => (
          <div key={i} className="flex items-center">
            <button onClick={() => removeAt(i)} title="Remove node" className="group">
              <div className="flex items-center rounded-lg border-2 border-primary/40 bg-primary/5 overflow-hidden group-hover:border-rose-500 group-hover:bg-rose-500/10 transition">
                <div className="px-3 py-2 font-mono font-bold text-primary group-hover:text-rose-600">{v}</div>
                <div className="px-2 py-2 border-s border-primary/40 text-[10px] text-muted-foreground">next</div>
              </div>
            </button>
            {i < list.length - 1 && <div className="text-primary mx-0.5">→</div>}
          </div>
        ))}
        <div className="text-xs text-muted-foreground ms-1">→ null</div>
      </div>
      <div className="text-center text-xs text-muted-foreground">Click any node to remove it (no shifting needed — just rewire `next`).</div>
      <div className="flex gap-2 justify-center">
        <button onClick={prepend} className="rounded-lg bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold">prepend() — O(1)</button>
        <button onClick={append} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">append() — O(n)</button>
        <button onClick={() => setList([10, 25, 7, 42])} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">reset</button>
      </div>
    </div>
  );
}

export const linkedListContent: LessonContent = {
  explanation: {
    en: "A Linked List is a chain of nodes where each node stores a value and a pointer to the next node. Unlike an array, nodes are NOT contiguous in memory — they're connected by pointers. This makes inserting or deleting at the head an O(1) operation (no shifting), but random access by index becomes O(n) because you must walk the chain from the head.\n\nVariants: singly linked, doubly linked (each node also points to its previous neighbor), and circular linked lists.",
    ar: "القائمة المتّصلة سلسلة من العقد، كل عقدة تحوي قيمة ومؤشّرًا إلى التالية. الإدراج في الرأس O(1) لكن الوصول بفهرس O(n) لأنك تمشي من الرأس. الأنواع: مفردة الاتجاه، مزدوجة الاتجاه، ودائرية.",
  },
  keyPoints: [
    { en: "Each node = value + next pointer.", ar: "كل عقدة = قيمة + مؤشّر التالية." },
    { en: "Insert/delete at head: O(1).", ar: "الإدراج/الحذف في الرأس O(1)." },
    { en: "Random access: O(n) — must traverse.", ar: "الوصول بفهرس O(n)." },
    { en: "More memory than arrays (extra pointers).", ar: "يستهلك ذاكرة أكثر من المصفوفة بسبب المؤشّرات." },
  ],
  visual: <LinkedListViz />,
  code: [
    { lang: "Python", body: "class Node:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.next = nxt\n\nclass LinkedList:\n    def __init__(self): self.head = None\n    def prepend(self, val):\n        self.head = Node(val, self.head)\n    def find(self, val):\n        cur = self.head\n        while cur:\n            if cur.val == val: return cur\n            cur = cur.next\n        return None" },
    { lang: "JavaScript", body: "class Node {\n  constructor(val, next = null) { this.val = val; this.next = next; }\n}\nclass LinkedList {\n  constructor() { this.head = null; }\n  prepend(v) { this.head = new Node(v, this.head); }\n  find(v) {\n    for (let n = this.head; n; n = n.next) if (n.val === v) return n;\n    return null;\n  }\n}" },
  ],
  quizXp: 35,
  quiz: [
    { q: "Each linked-list node stores…", options: ["Just a value", "A value and a pointer to the next node", "A value and its index", "Two values"], correct: 1 },
    { q: "Time to insert at the head of a linked list?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0 },
    { q: "Time to access the k-th element?", options: ["O(1)", "O(log n)", "O(n)", "O(k log n)"], correct: 2 },
    { q: "A doubly linked list adds…", options: ["A value field", "A pointer to the previous node", "A hash", "A length counter"], correct: 1 },
    { q: "Vs an array, a linked list typically uses…", options: ["Less memory", "Same memory", "More memory (extra pointers)", "No memory"], correct: 2 },
  ],
};
