import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function HashTableViz() {
  const SIZE = 7;
  const [buckets, setBuckets] = useState<{ k: string; v: string }[][]>(() => Array.from({ length: SIZE }, () => []));
  const [k, setK] = useState("apple");
  const [v, setV] = useState("red");
  function hash(s: string) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % SIZE; }
  function put() {
    const i = hash(k);
    setBuckets((b) => b.map((bucket, idx) => idx === i ? [...bucket.filter((p) => p.k !== k), { k, v }] : bucket));
  }
  function del() {
    const i = hash(k);
    setBuckets((b) => b.map((bucket, idx) => idx === i ? bucket.filter((p) => p.k !== k) : bucket));
  }
  return (
    <div className="space-y-4">
      <div className="grid gap-1.5">
        {buckets.map((bucket, i) => (
          <div key={i} className={`flex items-center gap-2 rounded-lg border ${hash(k) === i ? "border-amber-500 bg-amber-500/5" : "border-border bg-card"} p-2`}>
            <span className="font-mono text-xs font-bold w-8 text-muted-foreground">[{i}]</span>
            {bucket.length === 0 ? <span className="text-xs italic text-muted-foreground">empty</span> : bucket.map((pair, j) => (
              <span key={j} className="rounded-md bg-primary/10 text-primary px-2 py-1 text-xs font-mono">{pair.k}: {pair.v}</span>
            ))}
            {bucket.length > 1 && <span className="ms-auto text-[10px] font-bold text-rose-500">⚠ collision</span>}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input value={k} onChange={(e) => setK(e.target.value)} placeholder="key" className="h-10 rounded-lg bg-card border border-border px-3 text-sm font-mono" />
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="value" className="h-10 rounded-lg bg-card border border-border px-3 text-sm font-mono" />
      </div>
      <div className="text-center text-xs text-muted-foreground font-mono">hash("{k}") → bucket {hash(k)}</div>
      <div className="flex gap-2 justify-center">
        <button onClick={put} className="rounded-lg bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold">put(key, value)</button>
        <button onClick={del} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">delete(key)</button>
        <button onClick={() => setBuckets(Array.from({ length: SIZE }, () => []))} className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold">clear</button>
      </div>
    </div>
  );
}

export const hashTableContent: LessonContent = {
  explanation: {
    en: "A Hash Table maps keys to values using a hash function: hash(key) → bucket index. Inserting, looking up, and deleting are all O(1) on average. The catch is collisions — two keys hashing to the same bucket. Two main strategies handle collisions: chaining (each bucket holds a small list of entries) and open addressing (probe the next free bucket).\n\nHash tables are the backbone of Python dicts, JavaScript objects, Java HashMaps, database indexes, caches, and de-duplication.",
    ar: "جدول التجزئة يربط مفاتيح بقيم عبر دالة hash → فهرس صندوق. العمليات O(1) في المتوسط. التصادمات تحدث عند تساوي hash مفتاحين، وتُعالَج بالـ chaining أو open addressing. يُستخدم في القواميس والكاشات والفهارس.",
  },
  keyPoints: [
    { en: "Average O(1) for insert, lookup, delete.", ar: "O(1) في المتوسط." },
    { en: "Worst case O(n) when many collisions.", ar: "أسوأ حالة O(n) مع كثرة التصادمات." },
    { en: "Load factor (n/buckets) drives resizing.", ar: "معامل التحميل يقود التوسيع." },
    { en: "Used by dict/object/Map/Set, caches, indexes.", ar: "يُستخدم في القواميس والكاشات والفهارس." },
  ],
  visual: <HashTableViz />,
  code: [
    { lang: "Python", body: "users = {}              # built-in hash table\nusers['alice'] = 30     # put\nprint(users['alice'])   # get -> 30\nif 'bob' in users: ...  # O(1) contains\ndel users['alice']      # delete" },
    { lang: "JavaScript", body: "const m = new Map();\nm.set('alice', 30);\nconsole.log(m.get('alice')); // 30\nm.has('bob');\nm.delete('alice');" },
  ],
  quizXp: 40,
  quiz: [
    { q: "Average lookup time in a hash table?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0 },
    { q: "A collision happens when…", options: ["The table is full", "Two keys hash to the same bucket", "A key is null", "The value is too big"], correct: 1 },
    { q: "Two common collision-handling strategies?", options: ["Sorting & merging", "Chaining & open addressing", "Pivoting & partitioning", "Heaping & queuing"], correct: 1 },
    { q: "Worst-case lookup time?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2 },
    { q: "Which built-in is essentially a hash table?", options: ["Python list", "Python dict", "JS Array", "C int"], correct: 1 },
  ],
};
