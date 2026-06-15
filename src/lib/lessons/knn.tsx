import { useMemo, useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

type P = { x: number; y: number; label: "A" | "B" };
const POINTS: P[] = [
  { x: 20, y: 30, label: "A" }, { x: 25, y: 35, label: "A" }, { x: 30, y: 25, label: "A" }, { x: 22, y: 45, label: "A" }, { x: 35, y: 38, label: "A" },
  { x: 70, y: 65, label: "B" }, { x: 80, y: 70, label: "B" }, { x: 75, y: 60, label: "B" }, { x: 85, y: 75, label: "B" }, { x: 78, y: 68, label: "B" },
];

function KnnViz() {
  const [k, setK] = useState(3);
  const [test, setTest] = useState<P>({ x: 50, y: 50, label: "A" });
  const sorted = useMemo(() => POINTS.map((p) => ({ p, d: Math.hypot(p.x - test.x, p.y - test.y) })).sort((a, b) => a.d - b.d), [test]);
  const neighbors = sorted.slice(0, k);
  const counts = { A: 0, B: 0 };
  neighbors.forEach((n) => counts[n.p.label]++);
  const predicted = counts.A >= counts.B ? "A" : "B";

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 100 100" className="w-full h-72 mx-auto bg-card rounded-xl border border-border cursor-crosshair" style={{ maxWidth: 400 }}
        onClick={(e) => {
          const rect = (e.target as SVGSVGElement).getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          setTest({ x, y, label: "A" });
        }}>
        {neighbors.map((n, i) => (
          <line key={i} x1={test.x} y1={test.y} x2={n.p.x} y2={n.p.y} className="stroke-amber-500/60" strokeWidth={0.4} strokeDasharray="1 1" />
        ))}
        {POINTS.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={1.8} className={p.label === "A" ? "fill-rose-500" : "fill-sky-500"} />
        ))}
        <circle cx={test.x} cy={test.y} r={2.6} className={predicted === "A" ? "fill-rose-300 stroke-rose-700" : "fill-sky-300 stroke-sky-700"} strokeWidth={0.6} />
      </svg>
      <div className="flex items-center gap-3 justify-center text-xs">
        <label className="font-semibold">K = {k}</label>
        <input type="range" min={1} max={9} step={2} value={k} onChange={(e) => setK(parseInt(e.target.value))} className="accent-primary w-40" />
      </div>
      <div className="text-center text-xs text-muted-foreground">
        Click anywhere to place a query. Predicted class: <span className={`font-bold ${predicted === "A" ? "text-rose-500" : "text-sky-500"}`}>{predicted}</span> (A:{counts.A}, B:{counts.B})
      </div>
    </div>
  );
}

export const knnContent: LessonContent = {
  explanation: {
    en: "K-Nearest Neighbors (KNN) is one of the simplest supervised classifiers. To predict the class of a new point, you:\n1. Compute the distance from the new point to every training point.\n2. Pick the K closest neighbors.\n3. Take a majority vote among their labels.\n\nKNN does ZERO training — all the work happens at prediction time, which is why it's called a lazy learner. Choice of K matters: small K is noisy, large K oversmooths. Distance metric matters too (Euclidean, Manhattan, cosine). Feature scaling is essential because raw distances are dominated by big-magnitude features.",
    ar: "أقرب جيران: لتصنيف نقطة جديدة، اختر K أقرب نقطة من بيانات التدريب، وصوّت بالأغلبية على التسمية. لا يوجد تدريب — كل الحساب وقت التنبؤ. K كبير يُصلّب التصنيف، صغير يُضجّجه. مهم تطبيع السمات.",
  },
  keyPoints: [
    { en: "Lazy learner — no training phase.", ar: "متعلّم كسول — لا تدريب." },
    { en: "Distance metric and K are key hyperparameters.", ar: "K والمسافة من أهم المعاملات." },
    { en: "Sensitive to feature scale — normalize first.", ar: "حساسة لمقاييس السمات — طبّع أولاً." },
    { en: "Prediction cost: O(n · d) per query.", ar: "تكلفة التنبؤ O(n·d) لكل استعلام." },
  ],
  visual: <KnnViz />,
  code: [
    { lang: "Python", body: "from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\n\nX_train = [[20,30],[25,35],[70,65],[80,70]]\ny_train = ['A','A','B','B']\nsc = StandardScaler().fit(X_train)\nknn = KNeighborsClassifier(n_neighbors=3).fit(sc.transform(X_train), y_train)\nprint(knn.predict(sc.transform([[50, 50]])))" },
    { lang: "JavaScript", body: "function knnPredict(points, query, k = 3) {\n  const dist = points.map(p => ({ p, d: Math.hypot(p.x-query.x, p.y-query.y) }));\n  dist.sort((a,b) => a.d - b.d);\n  const counts = {};\n  for (const { p } of dist.slice(0, k)) counts[p.label] = (counts[p.label] || 0) + 1;\n  return Object.entries(counts).sort((a,b) => b[1] - a[1])[0][0];\n}" },
  ],
  quizXp: 45,
  quiz: [
    { q: "KNN is which type of algorithm?", options: ["Unsupervised clustering", "Supervised classification (lazy)", "Reinforcement learning", "Neural network"], correct: 1 },
    { q: "When does KNN do its 'training'?", options: ["Before predicting", "It just stores data; work happens at prediction time", "Continuously online", "Never"], correct: 1 },
    { q: "K is too small → the model is…", options: ["Smooth", "Noisy / sensitive to outliers", "Always wrong", "Constant"], correct: 1 },
    { q: "Why normalize features?", options: ["Speeds up prediction only", "Otherwise large-scale features dominate distance", "Makes labels integer", "It's optional cosmetics"], correct: 1 },
    { q: "Per-query prediction cost on n training points?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2 },
  ],
};
