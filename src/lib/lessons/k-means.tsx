import { useMemo } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

type P = { x: number; y: number };
type Step = { centroids: P[]; assign: number[]; msg: string };

const POINTS: P[] = [
  { x: 20, y: 30 }, { x: 25, y: 40 }, { x: 30, y: 25 }, { x: 35, y: 35 }, { x: 22, y: 45 },
  { x: 75, y: 70 }, { x: 80, y: 65 }, { x: 85, y: 75 }, { x: 78, y: 60 }, { x: 90, y: 72 },
  { x: 70, y: 25 }, { x: 80, y: 30 }, { x: 75, y: 20 }, { x: 85, y: 35 },
];
const K = 3;

function dist(a: P, b: P) { return Math.hypot(a.x - b.x, a.y - b.y); }

function buildSteps(): Step[] {
  let centroids: P[] = [{ x: 10, y: 10 }, { x: 90, y: 90 }, { x: 90, y: 10 }];
  const steps: Step[] = [{ centroids: [...centroids], assign: POINTS.map(() => -1), msg: "Initial centroids" }];
  for (let iter = 0; iter < 5; iter++) {
    const assign = POINTS.map((p) => {
      let best = 0, bd = Infinity;
      centroids.forEach((c, i) => { const d = dist(p, c); if (d < bd) { bd = d; best = i; } });
      return best;
    });
    steps.push({ centroids: [...centroids], assign: [...assign], msg: `Iter ${iter + 1}: assign each point to nearest centroid` });
    const next: P[] = centroids.map((_, k) => {
      const grp = POINTS.filter((_, i) => assign[i] === k);
      if (!grp.length) return centroids[k];
      return { x: grp.reduce((s, p) => s + p.x, 0) / grp.length, y: grp.reduce((s, p) => s + p.y, 0) / grp.length };
    });
    const moved = next.some((c, i) => dist(c, centroids[i]) > 0.1);
    centroids = next;
    steps.push({ centroids: [...centroids], assign: [...assign], msg: `Iter ${iter + 1}: move centroids to cluster means` });
    if (!moved) break;
  }
  steps.push({ centroids: [...centroids], assign: steps[steps.length - 1].assign, msg: "Converged" });
  return steps;
}

const COLORS = ["fill-rose-500", "fill-sky-500", "fill-emerald-500"];
const STROKE = ["stroke-rose-500", "stroke-sky-500", "stroke-emerald-500"];

function KMeansViz() {
  const steps = useMemo(() => buildSteps(), []);
  return (
    <StepPlayer
      steps={steps}
      render={(s) => (
        <svg viewBox="0 0 100 100" className="w-full h-72 mx-auto bg-card rounded-xl border border-border" style={{ maxWidth: 400 }}>
          {POINTS.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={1.8} className={s.assign[i] >= 0 ? COLORS[s.assign[i]] : "fill-muted-foreground/60"} />
          ))}
          {s.centroids.map((c, i) => (
            <g key={i}>
              <circle cx={c.x} cy={c.y} r={3.5} className={`fill-card ${STROKE[i]}`} strokeWidth={1.5} />
              <text x={c.x} y={c.y + 1.2} textAnchor="middle" className="text-[3px] font-bold fill-foreground">C{i + 1}</text>
            </g>
          ))}
        </svg>
      )}
      caption={(s) => <span>{s.msg}</span>}
    />
  );
}

export const kMeansContent: LessonContent = {
  explanation: {
    en: `K-Means is the most common UNSUPERVISED clustering algorithm. You decide how many clusters K you want; the algorithm finds them automatically.\n\n1. Pick K starting centroids (often random).\n2. Assign every data point to the NEAREST centroid.\n3. Move each centroid to the MEAN position of the points assigned to it.\n4. Repeat steps 2–3 until centroids stop moving.\n\nK-Means minimizes the within-cluster sum of squared distances. It assumes roughly spherical, equal-sized clusters and is sensitive to the initial centroid choice — that's why production code uses smart seeding like K-Means++.`,
    ar: "K-Means خوارزمية تجميع غير مُشرفة: اختر K مراكز، اربط كل نقطة بالأقرب، حدّث المراكز كمتوسط مجموعتها، وكرّر حتى التقارب. حساسة للتهيئة، لذا تُستخدم K-Means++ في الإنتاج.",
  },
  keyPoints: [
    { en: "K is chosen by the user.", ar: "يختار المستخدم K." },
    { en: "Iterates assign ↔ update centroids.", ar: "يُكرّر الإسناد وتحديث المراكز." },
    { en: "Sensitive to initial seeds.", ar: "حساسة للتهيئة." },
    { en: "Assumes roughly spherical clusters.", ar: "تفترض تجمعات شبه كروية." },
  ],
  visual: <KMeansViz />,
  code: [
    { lang: "Python", body: "from sklearn.cluster import KMeans\nimport numpy as np\n\nX = np.array([[20,30],[25,40],[75,70],[80,65],[70,25],[80,30]])\nkm = KMeans(n_clusters=3, n_init=10).fit(X)\nprint(km.labels_)        # cluster id of each point\nprint(km.cluster_centers_)" },
    { lang: "JavaScript", body: "// Pure-JS sketch: assign, recompute, repeat\nfunction kmeans(points, K, iters = 20) {\n  let cs = points.slice(0, K).map(p => ({...p}));\n  for (let it = 0; it < iters; it++) {\n    const assign = points.map(p => {\n      let best = 0, bd = Infinity;\n      cs.forEach((c, i) => { const d = Math.hypot(p.x-c.x, p.y-c.y); if (d < bd) { bd = d; best = i; } });\n      return best;\n    });\n    cs = cs.map((_, k) => {\n      const g = points.filter((_, i) => assign[i] === k);\n      if (!g.length) return cs[k];\n      return { x: g.reduce((s,p)=>s+p.x,0)/g.length, y: g.reduce((s,p)=>s+p.y,0)/g.length };\n    });\n  }\n  return cs;\n}" },
  ],
  quizXp: 50,
  quiz: [
    { q: "K-Means is what kind of learning?", options: ["Supervised", "Unsupervised", "Reinforcement", "Self-supervised"], correct: 1 },
    { q: "Who chooses K?", options: ["The algorithm", "The user", "Random", "Computed from data automatically"], correct: 1 },
    { q: "After assigning points, centroids move to the…", options: ["Median", "Mode", "Mean of their points", "Furthest point"], correct: 2 },
    { q: "K-Means is sensitive to…", options: ["The order of points", "Initial centroid placement", "The programming language", "Data type"], correct: 1 },
    { q: "K-Means works best when clusters are…", options: ["Very elongated", "Roughly spherical and similar size", "Hierarchical", "Empty"], correct: 1 },
  ],
};
