import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function ArrayPlayground() {
  const [arr, setArr] = useState<number[]>([10, 25, 7, 42, 18]);
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 justify-center">
        {arr.map((v, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`relative w-16 h-16 rounded-xl border-2 flex flex-col items-center justify-center font-mono font-bold transition ${selected === i ? "border-primary bg-primary/10 text-primary scale-110" : "border-border bg-card"}`}
          >
            <span className="text-lg">{v}</span>
            <span className="absolute -bottom-5 text-[10px] text-muted-foreground">[{i}]</span>
          </button>
        ))}
      </div>
      <div className="text-center text-sm text-muted-foreground pt-4">
        {selected !== null ? <>arr[{selected}] = <span className="font-mono font-bold text-primary">{arr[selected]}</span></> : "Click a cell to read its value by index."}
      </div>
      <div className="flex gap-2 justify-center">
        <button onClick={() => setArr([...arr, Math.floor(Math.random() * 99)])} className="rounded-lg bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold">push()</button>
        <button onClick={() => { setArr(arr.slice(0, -1)); setSelected(null); }} disabled={!arr.length} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-40">pop()</button>
        <button onClick={() => { setArr([10, 25, 7, 42, 18]); setSelected(null); }} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">reset</button>
      </div>
    </div>
  );
}

export const arraysContent: LessonContent = {
  explanation: {
    en: "An array is a contiguous block of memory holding values of the same type, accessed by an integer index starting at 0. Because the memory is contiguous, reading arr[i] takes constant time O(1) — the computer jumps directly to the address. The trade-off: inserting or deleting in the middle is O(n) because elements have to shift. Arrays are the foundation of nearly every other data structure (stacks, queues, hash tables, heaps).",
    ar: "المصفوفة كتلة متجاورة من الذاكرة تخزّن قيمًا من نفس النوع، يُوصل إليها بفهرس عددي يبدأ من 0. القراءة بفهرس بزمن ثابت O(1). أما الإدراج أو الحذف في المنتصف فبزمن O(n) لأن العناصر تنزاح. المصفوفة هي أساس كثير من البنى الأخرى.",
  },
  keyPoints: [
    { en: "Indexing is 0-based: first element is arr[0].", ar: "الفهرسة تبدأ من 0." },
    { en: "Random access by index is O(1).", ar: "الوصول العشوائي بفهرس O(1)." },
    { en: "Insert/delete in the middle is O(n).", ar: "الإدراج/الحذف في المنتصف O(n)." },
    { en: "push() / pop() at the end are amortized O(1).", ar: "push()/pop() في النهاية O(1) في المتوسط." },
  ],
  visual: <ArrayPlayground />,
  code: [
    { lang: "Python", body: "arr = [10, 25, 7, 42, 18]\nprint(arr[2])     # 7 (O(1))\narr.append(99)    # add to end\narr.pop()         # remove last\nfor x in arr:\n    print(x)" },
    { lang: "JavaScript", body: "const arr = [10, 25, 7, 42, 18];\nconsole.log(arr[2]); // 7\narr.push(99);\narr.pop();\narr.forEach(x => console.log(x));" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What is the index of the first element of an array?", options: ["1", "0", "-1", "depends on the language"], correct: 1 },
    { q: "Time complexity of reading arr[i]?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0 },
    { q: "Time complexity of inserting at the beginning?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2, explain: "Every element must shift one position." },
    { q: "Given arr = [4, 8, 15, 16, 23], what is arr[3]?", options: ["15", "16", "23", "4"], correct: 1 },
    { q: "Which operation is amortized O(1) on a dynamic array?", options: ["Insert at start", "Push to end", "Delete from middle", "Reverse"], correct: 1 },
  ],
};
