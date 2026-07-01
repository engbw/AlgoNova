import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { useAppStore, type Specialization } from "@/lib/store";
import { buildAssessment, scoreAssessment, type ScoredAssessment } from "@/lib/assessment";
import { findAlgorithm } from "@/lib/algorithms";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ClipboardCheck, ArrowRight, Trophy, Target, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useTr, tr as trNH } from "@/lib/i18n";

export const Route = createFileRoute("/assessment")({
  head: () => ({ meta: [{ title: "Placement Assessment — AlgoNova" }] }),
  component: () => (
    <AuthGuard>
      <AppShell><AssessmentPage /></AppShell>
    </AuthGuard>
  ),
});

function AssessmentPage() {
  const tr = useTr();
  const user = useAppStore((s) => s.user)!;
  const saveAssessment = useAppStore((s) => s.saveAssessment);
  const navigate = useNavigate();
  const spec: Specialization = (user.specialization as Specialization) || "se";

  const questions = useMemo(() => buildAssessment(spec), [spec]);
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<ScoredAssessment | null>(null);
  const [saving, setSaving] = useState(false);

  const q = questions[idx];
  const picked = picks[idx];

  function pick(i: number) {
    if (submitted) return;
    const next = [...picks];
    next[idx] = i;
    setPicks(next);
  }
  function submit() {
    if (picked === null) return;
    setSubmitted(true);
  }
  function nextQ() {
    if (idx + 1 >= questions.length) {
      const r = scoreAssessment(spec, questions, picks);
      setResult(r);
      return;
    }
    setIdx((i) => i + 1);
    setSubmitted(false);
  }

  async function finishAndContinue() {
    if (!result) return;
    setSaving(true);
    try {
      await saveAssessment(result);
      toast.success(trNH(`Placement complete — ${result.placementLevel}`));
      navigate({ to: "/algorithms/$slug", params: { slug: result.recommendedStartLesson } });
    } catch (e) {
      toast.error(trNH("Could not save your assessment"), { description: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(false);
    }
  }

  if (result) return <ReportView result={result} onContinue={finishAndContinue} saving={saving} />;

  const progress = ((idx + (submitted ? 1 : 0)) / questions.length) * 100;
  const isCorrect = submitted && picked === q.correct;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="rounded-3xl bg-gradient-primary p-6 text-primary-foreground shadow-glow">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-80">
          <ClipboardCheck className="h-4 w-4" /> {tr("Placement Assessment")}
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold">{tr("Find your starting point")}</h1>
        <p className="mt-1 text-sm opacity-90">{questions.length} {tr("questions · tailored to your specialization")}</p>
        <div className="mt-4 h-2 w-full rounded-full bg-white/20 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-white rounded-full" />
        </div>
      </header>

      <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-muted-foreground">{tr("Question")} {idx + 1} {tr("of")} {questions.length}</span>
          <span className="text-[10px] font-bold uppercase rounded-full bg-muted px-2.5 py-1 text-primary">{tr(q.topic)}</span>
        </div>
        <h2 className="font-display text-xl font-semibold">{tr(q.q)}</h2>
        <div className="mt-5 space-y-2">
          {q.options.map((opt, i) => {
            const isPicked = i === picked;
            const correctI = i === q.correct;
            let cls = "border-border bg-card hover:border-primary/50";
            if (submitted) {
              if (correctI) cls = "border-emerald-500 bg-emerald-500/10";
              else if (isPicked) cls = "border-rose-500 bg-rose-500/10";
              else cls = "border-border bg-card opacity-50";
            } else if (isPicked) cls = "border-primary bg-primary/5";
            return (
              <button key={i} disabled={submitted} onClick={() => pick(i)}
                className={`w-full text-start px-4 py-3 rounded-xl border-2 transition flex items-center justify-between gap-3 ${cls}`}>
                <span className="text-sm font-medium">{tr(opt)}</span>
                {submitted && correctI && <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />}
                {submitted && isPicked && !correctI && <XCircle className="h-5 w-5 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex justify-between items-center">
          <span className="text-xs text-muted-foreground">{submitted ? (isCorrect ? tr("Correct") : tr("Not quite")) : tr("Pick the best answer")}</span>
          {!submitted ? (
            <Button onClick={submit} disabled={picked === null} className="bg-gradient-primary text-primary-foreground">
              {tr("Submit")}
            </Button>
          ) : (
            <Button onClick={nextQ} className="bg-gradient-primary text-primary-foreground">
              {idx + 1 >= questions.length ? tr("See my placement") : tr("Next question")}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function ReportView({ result, onContinue, saving }: { result: ScoredAssessment; onContinue: () => void; saving: boolean }) {
  const { t, i18n } = useTranslation();
  const tr = useTr();
  const lang = i18n.language as "en" | "ar";
  const rec = findAlgorithm(result.recommendedStartLesson);
  const levelColor = {
    beginner: "from-emerald-500 to-teal-500",
    intermediate: "from-amber-500 to-orange-500",
    advanced: "from-violet-500 to-fuchsia-500",
  }[result.placementLevel];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${levelColor} p-8 text-white shadow-glow`}>
        <Trophy className="h-10 w-10" />
        <p className="mt-3 text-xs uppercase tracking-wider opacity-90">{tr("Your placement")}</p>
        <h1 className="mt-1 font-display text-4xl font-bold capitalize">{t(result.placementLevel)}</h1>
        <p className="mt-2 text-sm opacity-90">
          {tr("You scored")} <span className="font-bold">{result.score}/{result.total}</span> ({result.percentage}%)
        </p>
      </motion.header>

      <div className="grid gap-4 sm:grid-cols-2">
        <ReportCard title={tr("Strengths")} icon={Target} color="text-emerald-500" items={result.strengths} empty={tr("Keep practicing across topics.")} />
        <ReportCard title={tr("To improve")} icon={AlertTriangle} color="text-amber-500" items={result.weaknesses} empty={tr("No weak spots detected — great!")} />
      </div>

      {rec && (
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">{tr("Recommended starting lesson")}</div>
          <h3 className="mt-2 font-display text-2xl font-bold">{rec.name[lang]}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{rec.summary[lang]}</p>
          {result.grantedLessons.length > 0 && (
            <p className="mt-3 text-xs text-muted-foreground">
              ✓ {result.grantedLessons.length} {tr("earlier lessons unlocked as already-mastered.")}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3 justify-end">
        <Link to="/dashboard" className="text-sm text-muted-foreground self-center">{tr("Skip for now")}</Link>
        <Button onClick={onContinue} disabled={saving} className="bg-gradient-primary text-primary-foreground">
          {saving ? tr("Saving…") : <>{tr("Start learning")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></>}
        </Button>
      </div>
    </div>
  );
}

function ReportCard({ title, icon: Icon, color, items, empty }: { title: string; icon: any; color: string; items: string[]; empty: string }) {
  const tr = useTr();
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2"><Icon className={`h-5 w-5 ${color}`} /><span className="font-semibold">{title}</span></div>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {items.map((t) => (
            <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">{tr(t)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
