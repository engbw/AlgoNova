import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function CollisionViz() {
  const [a, setA] = useState({ x: 30, y: 30, w: 30, h: 25 });
  const [b, setB] = useState({ x: 60, y: 50, w: 25, h: 30 });
  const collide = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 120 100" className="w-full h-64 mx-auto bg-card rounded-xl border border-border" style={{ maxWidth: 480 }}>
        <rect x={a.x} y={a.y} width={a.w} height={a.h} className={collide ? "fill-rose-500/40 stroke-rose-500" : "fill-sky-500/40 stroke-sky-500"} strokeWidth={1} />
        <rect x={b.x} y={b.y} width={b.w} height={b.h} className={collide ? "fill-rose-500/40 stroke-rose-500" : "fill-emerald-500/40 stroke-emerald-500"} strokeWidth={1} />
      </svg>
      <div className={`text-center text-sm font-bold ${collide ? "text-rose-500" : "text-emerald-500"}`}>
        {collide ? "💥 Collision!" : "✓ No collision"}
      </div>
      <div className="grid grid-cols-4 gap-2 text-xs">
        {(["x", "y"] as const).map((k) => (
          <label key={`a${k}`}>A.{k}: {a[k]}<input type="range" min={0} max={90} value={a[k]} onChange={(e) => setA({ ...a, [k]: parseInt(e.target.value) })} className="w-full accent-primary" /></label>
        ))}
        {(["x", "y"] as const).map((k) => (
          <label key={`b${k}`}>B.{k}: {b[k]}<input type="range" min={0} max={90} value={b[k]} onChange={(e) => setB({ ...b, [k]: parseInt(e.target.value) })} className="w-full accent-primary" /></label>
        ))}
      </div>
    </div>
  );
}

export const collisionDetectionContent: LessonContent = {
  explanation: {
    en: "Collision Detection is fundamental for any 2D game or physics simulation. The simplest test is AABB (Axis-Aligned Bounding Box) — two rectangles overlap when, on BOTH axes, the start of one is before the end of the other:\n\n   a.x < b.x + b.w  AND  a.x + a.w > b.x\n   a.y < b.y + b.h  AND  a.y + a.h > b.y\n\nFor circles, check whether the distance between centers is less than the sum of radii — using squared distance avoids the sqrt. With many objects, brute-force pairwise tests are O(n²); spatial partitioning (grid, quadtree, BVH) brings it closer to O(n log n) for the broad phase, with AABB tests used only for likely pairs.",
    ar: "كشف التصادم: اختبار AABB لاثنين من المستطيلات يتحقق من التداخل على المحورين. للدوائر: المسافة بين المركزين أصغر من مجموع الأنصاف (نستخدم المربّع لتجنّب الجذر). مع كثير من الأجسام نستخدم تقسيمًا مكانيًا.",
  },
  keyPoints: [
    { en: "AABB: cheap rectangle overlap test.", ar: "اختبار AABB رخيص." },
    { en: "Circle test: d² < (r₁ + r₂)².", ar: "اختبار الدائرة: d² < (r₁+r₂)²." },
    { en: "Naive: O(n²) pairwise checks.", ar: "ساذج O(n²)." },
    { en: "Grid / quadtree / BVH reduce broad phase.", ar: "الشبكة وQuadtree تقللان المرحلة العريضة." },
  ],
  visual: <CollisionViz />,
  code: [
    { lang: "Python", body: "def aabb_overlap(a, b):\n    return (a['x'] < b['x'] + b['w'] and\n            a['x'] + a['w'] > b['x'] and\n            a['y'] < b['y'] + b['h'] and\n            a['y'] + a['h'] > b['y'])\n\ndef circle_overlap(c1, c2):\n    dx, dy = c1['x'] - c2['x'], c1['y'] - c2['y']\n    return dx*dx + dy*dy < (c1['r'] + c2['r']) ** 2" },
    { lang: "JavaScript", body: "const aabb = (a, b) =>\n  a.x < b.x + b.w && a.x + a.w > b.x &&\n  a.y < b.y + b.h && a.y + a.h > b.y;\n\nconst circle = (c1, c2) => {\n  const dx = c1.x - c2.x, dy = c1.y - c2.y;\n  return dx*dx + dy*dy < (c1.r + c2.r) ** 2;\n};" },
  ],
  quizXp: 40,
  quiz: [
    { q: "What does AABB stand for?", options: ["Always-Adjusted Bounding Box", "Axis-Aligned Bounding Box", "Approximate Adjacent Body Box", "Array of Adjacent Bit Bins"], correct: 1 },
    { q: "Two AABBs overlap when both axes overlap. True or false?", options: ["True", "False"], correct: 0 },
    { q: "Why compare squared distance for circles instead of distance?", options: ["More accurate", "Avoid an expensive sqrt", "Required by the spec", "Smaller numbers"], correct: 1 },
    { q: "Naive pairwise collision detection on n objects costs…", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 3 },
    { q: "Which technique speeds up the broad phase?", options: ["Bubble sort", "Quadtree / spatial grid", "Hashing the textures", "Lowering FPS"], correct: 1 },
  ],
};
