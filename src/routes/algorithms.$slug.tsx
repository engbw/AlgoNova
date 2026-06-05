import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { findAlgorithm } from "@/lib/algorithms";
import { BubbleSortViz } from "@/components/viz/BubbleSortViz";
import { Quiz } from "@/components/Quiz";
import { ChallengeEditor } from "@/components/ChallengeEditor";
import { useAppStore } from "@/lib/store";
import { ArrowLeft, Sparkles, Database, Cpu, Code2 } from "lucide-react";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from "recharts";

export const Route = createFileRoute("/algorithms/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${params.slug} — AlgoNova` }] }),
  component: () => (
    <AuthGuard>
      <AppShell><AlgoPage /></AppShell>
    </AuthGuard>
  ),
});

function AlgoPage() {
  const { slug } = Route.useParams();
  const { i18n } = useTranslation();
  const lang = i18n.language as "en" | "ar";
  const algo = findAlgorithm(slug);
  const addXP = useAppStore((s) => s.addXP);
  const markQuiz = useAppStore((s) => s.markQuizPassed);
  const markChal = useAppStore((s) => s.markChallengeSolved);
  const markLesson = useAppStore((s) => s.markLessonComplete);
  const user = useAppStore((s) => s.user);

  if (!algo) {
    return <div className="text-center py-20"><h2 className="text-2xl font-bold">Algorithm not found</h2><Link to="/algorithms" className="mt-4 inline-block text-primary">Back to algorithms</Link></div>;
  }

  const isFull = algo.hasFullPage;

  return (
    <article className="space-y-8">
      <Link to="/algorithms" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> All algorithms
      </Link>

      {/* Header */}
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-card">
        <div className="absolute -top-20 -end-20 h-64 w-64 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase">
              <span className="rounded-full bg-muted px-3 py-1 text-primary">{algo.category}</span>
              <span className="rounded-full bg-muted px-3 py-1 text-amber-600 dark:text-amber-400">{algo.difficulty}</span>
              <span className="rounded-full bg-gradient-primary px-3 py-1 text-primary-foreground">+{algo.xp} XP</span>
            </div>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold">
              <span className="gradient-text">{algo.name[lang]}</span>
            </h1>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{algo.summary[lang]}</p>
          </div>
        </div>
      </motion.header>

      {!isFull ? (
        <div className="rounded-3xl border-2 border-dashed border-border bg-card/50 p-12 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-4 font-display text-2xl font-bold">Full lesson coming soon</h3>
          <p className="mt-2 text-muted-foreground max-w-md mx-auto">
            This algorithm's interactive lesson is queued for the next release. Bubble Sort is fully built — try it now to see the quality bar.
          </p>
          <Link to="/algorithms/$slug" params={{ slug: "bubble-sort" }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow">
            Open Bubble Sort
          </Link>
        </div>
      ) : (
        <BubbleSortLesson
          onLessonDone={() => { markLesson(slug); if (user?.role === "student") { addXP(50); toast.success("+50 XP — lesson complete"); } }}
          onQuizDone={(score, total) => {
            if (score === total) {
              markQuiz(slug);
              if (user?.role === "student") { addXP(30); toast.success("+30 XP — perfect quiz!"); }
            }
          }}
          onChallengeDone={() => { markChal(slug); if (user?.role === "student") { addXP(100); toast.success("+100 XP — challenge solved!"); } }}
        />
      )}
    </article>
  );
}

function BubbleSortLesson({ onLessonDone, onQuizDone, onChallengeDone }: { onLessonDone: () => void; onQuizDone: (s: number, t: number) => void; onChallengeDone: () => void }) {
  const { i18n } = useTranslation();
  const lang = i18n.language as "en" | "ar";
  const [codeTab, setCodeTab] = useState<"py" | "js" | "cpp">("py");

  const explanationEN = "Bubble Sort is the gentlest introduction to sorting. The idea: walk through the list and swap any two adjacent items that are in the wrong order. After one full pass, the largest item has 'bubbled' to the end. Repeat with the remaining unsorted portion. It's simple, intuitive, and O(n²) — slow for big inputs but invaluable for understanding how sorting works.";
  const explanationAR = "ترتيب الفقاعة هو أبسط مدخل إلى الترتيب. الفكرة: تمشي عبر القائمة وتبدّل أي عنصرين متجاورين في ترتيب خاطئ. بعد كل تمريرة كاملة، يصعد أكبر عنصر إلى النهاية. كرّر العملية على الجزء غير المرتّب المتبقّي. بسيط وبديهي، تعقيده O(n²) — بطيء على المدخلات الكبيرة لكنه ممتاز لفهم آلية الترتيب.";

  const pseudo = `procedure bubbleSort(A: list of items)
  n := length(A)
  repeat
    swapped := false
    for i := 1 to n - 1 do
      if A[i - 1] > A[i] then
        swap(A[i - 1], A[i])
        swapped := true
      end if
    end for
    n := n - 1
  until not swapped
end procedure`;

  const pythonCode = `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`;

  const jsCode = `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`;

  const cppCode = `void bubbleSort(std::vector<int>& arr) {
  int n = arr.size();
  for (int i = 0; i < n - 1; i++) {
    bool swapped = false;
    for (int j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        std::swap(arr[j], arr[j + 1]);
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`;

  const code = codeTab === "py" ? pythonCode : codeTab === "js" ? jsCode : cppCode;

  const complexityData = [
    { case: "Best", ops: 10 },
    { case: "Average", ops: 100 },
    { case: "Worst", ops: 100 },
  ];

  const quiz = [
    { q: "What is the worst-case time complexity of Bubble Sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], correct: 2, explain: "Two nested loops each running up to n times yields O(n²)." },
    { q: "After the first complete pass, where is the largest element guaranteed to be?", options: ["At the start", "At the end", "In the middle", "Unknown"], correct: 1, explain: "Each pass bubbles the largest remaining element to the end." },
    { q: "What is the space complexity of Bubble Sort?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2, explain: "Bubble sort is in-place — it uses constant auxiliary memory." },
    { q: "Bubble Sort is a stable sort. What does that mean?", options: ["It never crashes", "Equal elements keep their relative order", "It uses constant memory", "It always runs in O(n)"], correct: 1, explain: "A stable sort preserves the original order of equal-valued elements." },
    { q: "What's the best-case time complexity if the array is already sorted (with the early-exit optimization)?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], correct: 2, explain: "With the swapped-flag optimization a single pass detects sorted input — O(n)." },
  ];

  return (
    <>
      {/* Explanation */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> Explanation</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lang === "ar" ? explanationAR : explanationEN}</p>
      </section>

      {/* Visualization */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Database className="h-5 w-5 text-primary" /> Interactive Visualization</h2>
        <p className="mt-2 text-sm text-muted-foreground">Watch each comparison and swap. Edit the array, change the speed, step through manually.</p>
        <div className="mt-5"><BubbleSortViz /></div>
        <div className="mt-5 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <Legend color="bg-primary/30" label="Unsorted" />
          <Legend color="bg-amber-400" label="Comparing" />
          <Legend color="bg-rose-500" label="Swapped" />
          <Legend color="bg-emerald-500" label="Sorted" />
        </div>
      </section>

      {/* Pseudocode + Code */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h2 className="font-display text-xl font-bold mb-3">Pseudocode</h2>
          <pre className="rounded-xl bg-code-bg p-4 text-sm font-mono text-emerald-200 overflow-x-auto leading-relaxed">{pseudo}</pre>
        </section>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl font-bold flex items-center gap-2"><Code2 className="h-5 w-5 text-primary" /> Implementation</h2>
            <div className="flex gap-1 bg-muted rounded-lg p-1">
              {(["py", "js", "cpp"] as const).map((t) => (
                <button key={t} onClick={() => setCodeTab(t)}
                  className={`px-3 py-1 text-xs font-bold rounded-md ${codeTab === t ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground"}`}>
                  {t === "py" ? "Python" : t === "js" ? "JS" : "C++"}
                </button>
              ))}
            </div>
          </div>
          <pre className="rounded-xl bg-code-bg p-4 text-sm font-mono text-emerald-200 overflow-x-auto leading-relaxed">{code}</pre>
        </section>
      </div>

      {/* Complexity */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Cpu className="h-5 w-5 text-primary" /> Complexity Analysis</h2>
        <div className="grid gap-6 mt-5 md:grid-cols-2">
          <div className="space-y-3 text-sm">
            <CRow label="Best case (sorted)" value="O(n)" />
            <CRow label="Average case" value="O(n²)" />
            <CRow label="Worst case (reverse-sorted)" value="O(n²)" />
            <CRow label="Space" value="O(1) — in-place" />
            <CRow label="Stable" value="Yes" />
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complexityData}>
                <XAxis dataKey="case" stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="ops" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold">Real-World Applications</h2>
        <div className="grid gap-4 mt-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Teaching sorting", desc: "Often the first algorithm taught — its mechanics are visible at every step." },
            { title: "Tiny / nearly-sorted data", desc: "On almost-sorted small inputs the early-exit makes it competitive." },
            { title: "Embedded systems", desc: "Negligible memory overhead suits memory-constrained microcontrollers." },
            { title: "Debugging baselines", desc: "Used as a reference oracle when validating fancier sort implementations." },
          ].map((a) => (
            <div key={a.title} className="rounded-2xl bg-elevated p-4 border border-border">
              <h4 className="font-semibold">{a.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <button onClick={onLessonDone} className="text-sm font-semibold text-primary hover:underline">
            Mark lesson as complete →
          </button>
        </div>
      </section>

      {/* Quiz */}
      <section>
        <h2 className="font-display text-2xl font-bold mb-4">Quiz</h2>
        <Quiz questions={quiz} onComplete={(s) => onQuizDone(s, quiz.length)} />
      </section>

      {/* Challenge */}
      <section>
        <h2 className="font-display text-2xl font-bold mb-2">Challenge</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Implement <code className="font-mono bg-muted px-1.5 py-0.5 rounded">bubbleSort(arr)</code> that returns a new sorted ascending array.
        </p>
        <ChallengeEditor
          fnName="bubbleSort"
          starter={`function bubbleSort(arr) {
  // Your code here
  return arr;
}`}
          tests={[
            { input: [5, 2, 9, 1, 7], expected: [1, 2, 5, 7, 9], label: "mixed values" },
            { input: [1, 2, 3, 4], expected: [1, 2, 3, 4], label: "already sorted" },
            { input: [4, 3, 2, 1], expected: [1, 2, 3, 4], label: "reverse sorted" },
            { input: [42], expected: [42], label: "single element" },
            { input: [], expected: [], label: "empty array" },
          ]}
          onPass={onChallengeDone}
        />
      </section>
    </>
  );
}

function CRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono font-semibold text-primary">{value}</span>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-3 w-3 rounded ${color}`} /> {label}
    </span>
  );
}
