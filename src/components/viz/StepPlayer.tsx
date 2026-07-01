import { useEffect, useRef, useState, type ReactNode } from "react";
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTr } from "@/lib/i18n";

/**
 * Generic interactive step player.
 * Pass a `steps` array (any shape) and a `render(step, index)` function.
 * Provides Play / Pause / Next / Prev / Reset and a speed slider.
 */
export function StepPlayer<T>({
  steps,
  render,
  caption,
  initialSpeed = 600,
  height = "auto",
}: {
  steps: T[];
  render: (step: T, idx: number) => ReactNode;
  caption?: (step: T, idx: number) => ReactNode;
  initialSpeed?: number;
  height?: string;
}) {
  const tr = useTr();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setIdx(0); setPlaying(false); }, [steps]);

  useEffect(() => {
    if (!playing) return;
    if (idx >= steps.length - 1) { setPlaying(false); return; }
    timer.current = setTimeout(() => setIdx((i) => i + 1), speed);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [playing, idx, steps.length, speed]);

  if (!steps.length) return null;
  const step = steps[Math.min(idx, steps.length - 1)];

  return (
    <div className="rounded-2xl border border-border bg-elevated p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setPlaying((p) => !p)} className="bg-gradient-primary text-primary-foreground">
          {playing ? <Pause className="h-4 w-4 me-1" /> : <Play className="h-4 w-4 me-1" />}
          {playing ? tr("Pause") : tr("Play")}
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setIdx((i) => Math.max(0, i - 1)); }}>
          <SkipBack className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}>
          <SkipForward className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setIdx(0); }}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <div className="ms-auto text-xs font-mono text-muted-foreground">
          {tr("Step")} {idx + 1} / {steps.length}
        </div>
      </div>

      <div style={{ minHeight: height }}>{render(step, idx)}</div>

      {caption && (
        <div className="mt-3 rounded-xl bg-card border border-border px-3 py-2 text-xs text-muted-foreground">
          {caption(step, idx)}
        </div>
      )}

      <div className="mt-4">
        <label className="text-xs font-semibold text-muted-foreground">{tr("Speed:")} {speed}{tr("ms / step")}</label>
        <input
          type="range" min={150} max={1500} step={50}
          value={speed} onChange={(e) => setSpeed(parseInt(e.target.value))}
          className="mt-2 w-full accent-primary"
        />
      </div>
    </div>
  );
}
