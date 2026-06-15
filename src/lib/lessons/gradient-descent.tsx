import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

// f(x) = (x - 3)^2 + 1, f'(x) = 2(x - 3)
function buildSteps(lr: number, startX: number) {
  const steps: { x: number; loss: number; grad: number }[] = [];
  let x = startX;
  for (let i = 0; i < 20; i++) {
    const loss = (x - 3) ** 2 + 1;
    const grad = 2 * (x - 3);
    steps.push({ x, loss, grad });
    if (Math.abs(grad) < 0.001) break;
    x = x - lr * grad;
  }
  return steps;
}

function GdViz() {
  const [lr, setLr] = useState(0.2);
  const [startX, setStartX] = useState(-2);
  const steps = useMemo(() => buildSteps(lr, startX), [lr, startX]);
  const xs: number[] = [];
  for (let v = -3; v <= 9; v += 0.1) xs.push(v);
  const curve = xs.map((v) => ({ x: v, y: (v - 3) ** 2 + 1 }));
  const toScreen = (x: number, y: number) => [((x + 3) / 12) * 100, 100 - Math.min(95, (y / 40) * 100)];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <label>Learning rate: <span className="font-mono font-bold">{lr.toFixed(2)}</span>
          <input type="range" min={0.05} max={1.05} step={0.05} value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} className="mt-1 w-full accent-primary" />
        </label>
        <label>Start x: <span className="font-mono font-bold">{startX}</span>
          <input type="range" min={-3} max={8} step={0.5} value={startX} onChange={(e) => setStartX(parseFloat(e.target.value))} className="mt-1 w-full accent-primary" />
        </label>
      </div>
      <StepPlayer
        steps={steps}
        render={(s, i) => (
          <svg viewBox="0 0 100 100" className="w-full h-64 mx-auto bg-card rounded-xl border border-border" style={{ maxWidth: 480 }}>
            <polyline points={curve.map((p) => toScreen(p.x, p.y).join(",")).join(" ")} className="fill-none stroke-primary/60" strokeWidth={0.6} />
            {steps.slice(0, i + 1).map((st, idx) => { const [sx, sy] = toScreen(st.x, st.loss); return <circle key={idx} cx={sx} cy={sy} r={1.2} className="fill-amber-500" />; })}
            {(() => { const [sx, sy] = toScreen(s.x, s.loss); return <circle cx={sx} cy={sy} r={2.2} className="fill-rose-500" />; })()}
          </svg>
        )}
        caption={(s) => <span className="font-mono">x = {s.x.toFixed(3)}  loss = {s.loss.toFixed(3)}  grad = {s.grad.toFixed(3)}</span>}
      />
    </div>
  );
}

export const gradientDescentContent: LessonContent = {
  explanation: {
    en: "Gradient Descent is the optimization workhorse behind most of machine learning. Given a differentiable LOSS function L(θ), repeat:\n\n   θ ← θ − η · ∇L(θ)\n\nwhere η (eta) is the learning rate and ∇L(θ) is the gradient (direction of steepest INCREASE). Stepping AGAINST the gradient moves us downhill toward a minimum.\n\nLearning rate is everything. Too small ⇒ glacial convergence. Too large ⇒ you overshoot and possibly diverge. Variants like Stochastic GD (use one or a few samples per step), Momentum, RMSProp, and Adam dramatically accelerate training on real neural networks.",
    ar: "النزول الاشتقاقي يحدّث الباراميتر θ في عكس اتجاه التدرّج: θ ← θ − η·∇L. معدل التعلّم η حاسم: صغير جدًا ⇒ بطء، كبير جدًا ⇒ تباعد. متغيراته (SGD, Momentum, Adam) هي محرّك التعلم العميق.",
  },
  keyPoints: [
    { en: "Step against the gradient.", ar: "خطوة عكس التدرّج." },
    { en: "Learning rate is critical.", ar: "معدل التعلّم حاسم." },
    { en: "Convex loss ⇒ global min guaranteed.", ar: "خسارة محدّبة ⇒ حد أدنى شامل." },
    { en: "Powers neural-network training (Adam, SGD).", ar: "أساس تدريب الشبكات العصبية." },
  ],
  visual: <GdViz />,
  code: [
    { lang: "Python", body: "def gradient_descent(grad, x0, lr=0.1, steps=100, tol=1e-6):\n    x = x0\n    for _ in range(steps):\n        g = grad(x)\n        if abs(g) < tol: break\n        x -= lr * g\n    return x\n\n# Minimize (x - 3)^2 + 1\nprint(gradient_descent(lambda x: 2 * (x - 3), x0=-5, lr=0.2))" },
    { lang: "JavaScript", body: "function gradientDescent(grad, x0, lr = 0.1, steps = 100) {\n  let x = x0;\n  for (let i = 0; i < steps; i++) {\n    const g = grad(x);\n    if (Math.abs(g) < 1e-6) break;\n    x -= lr * g;\n  }\n  return x;\n}\nconsole.log(gradientDescent(x => 2 * (x - 3), -5, 0.2));" },
  ],
  quizXp: 50,
  quiz: [
    { q: "Gradient descent moves the parameter…", options: ["Along the gradient (uphill)", "Against the gradient (downhill)", "Randomly", "Perpendicular to the gradient"], correct: 1 },
    { q: "What does the learning rate control?", options: ["Step size", "Number of features", "Loss function", "Batch size"], correct: 0 },
    { q: "If the learning rate is too large…", options: ["Convergence is faster always", "You may overshoot and diverge", "Gradient becomes zero", "Loss becomes negative"], correct: 1 },
    { q: "On a convex loss, gradient descent finds…", options: ["Any local min", "The global minimum", "A saddle point only", "Nothing"], correct: 1 },
    { q: "Stochastic gradient descent (SGD) updates using…", options: ["The full dataset each step", "A single (or few) random samples", "The previous gradient only", "No gradient"], correct: 1 },
  ],
};
