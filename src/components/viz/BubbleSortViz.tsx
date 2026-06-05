import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

type Step = { arr: number[]; i: number; j: number; swapped: boolean; sortedFrom: number };

function generateSteps(input: number[]): Step[] {
  const arr = [...input];
  const steps: Step[] = [{ arr: [...arr], i: -1, j: -1, swapped: false, sortedFrom: arr.length }];
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      steps.push({ arr: [...arr], i, j, swapped: false, sortedFrom: n - i });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ arr: [...arr], i, j, swapped: true, sortedFrom: n - i });
      }
    }
  }
  steps.push({ arr: [...arr], i: -1, j: -1, swapped: false, sortedFrom: 0 });
  return steps;
}

export function BubbleSortViz() {
  const [input, setInput] = useState<number[]>([5, 2, 9, 1, 7, 3, 8, 4]);
  const [inputStr, setInputStr] = useState("5,2,9,1,7,3,8,4");
  const [steps, setSteps] = useState<Step[]>(() => generateSteps([5, 2, 9, 1, 7, 3, 8, 4]));
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSteps(generateSteps(input));
    setStepIdx(0);
    setPlaying(false);
  }, [input]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStepIdx((s) => s + 1), speed);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, stepIdx, steps.length, speed]);

  const cur = steps[stepIdx];
  const maxVal = Math.max(...cur.arr, 1);

  function applyInput() {
    const parsed = inputStr.split(/[,\s]+/).map((x) => parseInt(x.trim(), 10)).filter((n) => !isNaN(n)).slice(0, 14);
    if (parsed.length >= 2) setInput(parsed);
  }

  return (
    <div className="rounded-2xl border border-border bg-elevated p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setPlaying((p) => !p)} className="bg-gradient-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4 me-1" /> : <Play className="h-4 w-4 me-1" />}
          {playing ? "Pause" : "Play"}
        </Button>
        <Button size="sm" variant="outline" onClick={() => setStepIdx((s) => Math.max(0, s - 1))}>
          <SkipBack className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline" onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}>
          <SkipForward className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setStepIdx(0); setPlaying(false); }}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <div className="ms-auto text-xs font-mono text-muted-foreground">
          Step {stepIdx + 1} / {steps.length}
        </div>
      </div>

      {/* Bars */}
      <div className="flex items-end justify-center gap-2 h-64 sm:h-72">
        {cur.arr.map((v, idx) => {
          const isComparing = idx === cur.j || idx === cur.j + 1;
          const isSorted = idx >= cur.sortedFrom;
          let bg = "bg-primary/30";
          if (isSorted) bg = "bg-emerald-500";
          else if (cur.swapped && isComparing) bg = "bg-rose-500";
          else if (isComparing) bg = "bg-amber-400";
          return (
            <motion.div
              key={`${idx}-${v}`}
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`relative flex-1 max-w-[44px] rounded-t-lg ${bg} flex items-end justify-center pb-1 shadow-soft`}
              style={{ height: `${(v / maxVal) * 100}%` }}
            >
              <span className="text-[10px] sm:text-xs font-bold font-mono text-white">{v}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-muted-foreground">Custom input (comma-separated)</label>
          <div className="mt-1 flex gap-2">
            <input value={inputStr} onChange={(e) => setInputStr(e.target.value)}
              className="flex-1 h-10 rounded-xl bg-card border border-border px-3 text-sm font-mono" />
            <Button size="sm" onClick={applyInput}>Apply</Button>
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground">Speed: {speed}ms</label>
          <input type="range" min={100} max={1200} step={50} value={speed} onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="mt-3 w-full accent-primary" />
        </div>
      </div>
    </div>
  );
}
