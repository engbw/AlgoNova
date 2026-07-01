import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTr } from "@/lib/i18n";

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explain?: string;
}

export function Quiz({ questions, onComplete }: { questions: QuizQuestion[]; onComplete?: (score: number) => void }) {
  const tr = useTr();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  function submit() {
    if (picked === null) return;
    setSubmitted(true);
    if (picked === q.correct) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= questions.length) {
      setDone(true);
      onComplete?.(score + (submitted && picked === q.correct ? 0 : 0));
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setSubmitted(false);
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-2xl border border-border bg-elevated p-8 text-center">
        <Trophy className="mx-auto h-12 w-12 text-amber-500" />
        <h3 className="mt-4 font-display text-2xl font-bold gradient-text">{tr("Quiz complete!")}</h3>
        <p className="mt-2 text-muted-foreground">{tr("You scored")} {score} / {questions.length} ({pct}%)</p>
        <Button className="mt-5" onClick={() => { setIdx(0); setPicked(null); setSubmitted(false); setScore(0); setDone(false); }}>
          {tr("Try again")}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-elevated p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-muted-foreground">{tr("Question")} {idx + 1} {tr("of")} {questions.length}</span>
        <span className="text-xs font-bold text-primary">{tr("Score")}: {score}</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-6">
        <motion.div initial={{ width: 0 }} animate={{ width: `${((idx) / questions.length) * 100}%` }}
          className="h-full bg-gradient-primary" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <h4 className="font-display text-lg font-semibold mb-4">{tr(q.q)}</h4>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correct;
              const isPicked = i === picked;
              let cls = "border-border bg-card hover:border-primary/50";
              if (submitted) {
                if (isCorrect) cls = "border-emerald-500 bg-emerald-500/10";
                else if (isPicked) cls = "border-rose-500 bg-rose-500/10";
                else cls = "border-border bg-card opacity-50";
              } else if (isPicked) cls = "border-primary bg-primary/5";
              return (
                <button
                  key={i}
                  disabled={submitted}
                  onClick={() => setPicked(i)}
                  className={`w-full text-start px-4 py-3 rounded-xl border-2 transition flex items-center justify-between gap-3 ${cls}`}
                >
                  <span className="text-sm font-medium">{tr(opt)}</span>
                  {submitted && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />}
                  {submitted && isPicked && !isCorrect && <XCircle className="h-5 w-5 text-rose-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {submitted && q.explain && (
            <p className="mt-4 text-sm text-muted-foreground border-s-4 border-primary/40 ps-3">{tr(q.explain)}</p>
          )}

          <div className="mt-6 flex justify-end">
            {!submitted ? (
              <Button onClick={submit} disabled={picked === null} className="bg-gradient-primary text-primary-foreground">
                {tr("Submit")}
              </Button>
            ) : (
              <Button onClick={next} className="bg-gradient-primary text-primary-foreground">
                {idx + 1 >= questions.length ? tr("Finish") : tr("Next question")}
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
