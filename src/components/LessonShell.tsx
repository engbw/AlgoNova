import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, CheckCircle2, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAppStore } from "@/lib/store";
import { Quiz, type QuizQuestion } from "@/components/Quiz";
import type { Algorithm } from "@/lib/algorithms";

export interface LessonContent {
  explanation: { en: string; ar: string };
  visual?: ReactNode;
  code?: { lang: string; body: string }[];
  keyPoints?: { en: string; ar: string }[];
  quiz: QuizQuestion[];
  quizXp?: number;
}

export function LessonShell({ algo, content }: { algo: Algorithm; content: LessonContent }) {
  const { i18n } = useTranslation();
  const lang = i18n.language as "en" | "ar";
  const completedLessons = useAppStore((s) => s.completedLessons);
  const passedQuizzes = useAppStore((s) => s.passedQuizzes);
  const markLesson = useAppStore((s) => s.markLessonComplete);
  const markQuiz = useAppStore((s) => s.markQuizPassed);

  const lessonDone = completedLessons.includes(algo.slug);
  const quizDone = passedQuizzes.includes(algo.slug);
  const quizXp = content.quizXp ?? 30;

  return (
    <article className="space-y-8">
      <Link to="/algorithms" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> All algorithms
      </Link>

      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-card">
        <div className="absolute -top-20 -end-20 h-64 w-64 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase">
            <span className="rounded-full bg-muted px-3 py-1 text-primary">{algo.category}</span>
            <span className="rounded-full bg-muted px-3 py-1 text-amber-600 dark:text-amber-400">{algo.difficulty}</span>
            <span className="rounded-full bg-gradient-primary px-3 py-1 text-primary-foreground">+{algo.xp} XP</span>
            {lessonDone && (
              <span className="rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-3 py-1 inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Completed
              </span>
            )}
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold">
            <span className="gradient-text">{algo.name[lang]}</span>
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{algo.summary[lang]}</p>
        </div>
      </motion.header>

      {/* Explanation */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
        <h2 className="font-display text-2xl font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" /> Explanation
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground whitespace-pre-line">
          {content.explanation[lang]}
        </p>
        {content.keyPoints && (
          <ul className="mt-5 space-y-2">
            {content.keyPoints.map((p, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-primary font-bold">•</span>
                <span className="text-muted-foreground">{p[lang]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Visualization */}
      {content.visual && (
        <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
          <h2 className="font-display text-2xl font-bold mb-4">Interactive Demo</h2>
          {content.visual}
        </section>
      )}

      {/* Code samples */}
      {content.code && content.code.length > 0 && (
        <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
          <h2 className="font-display text-2xl font-bold mb-4">Code</h2>
          <div className="space-y-4">
            {content.code.map((c) => (
              <div key={c.lang}>
                <div className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{c.lang}</div>
                <pre className="rounded-xl bg-code-bg p-4 text-sm font-mono text-emerald-200 overflow-x-auto leading-relaxed">
                  {c.body}
                </pre>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Completion */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card text-center">
        {lessonDone ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-5 py-2.5 font-semibold">
            <CheckCircle2 className="h-5 w-5" /> Lesson completed
          </div>
        ) : (
          <button
            onClick={() => markLesson(algo.slug, algo.xp)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-6 py-3 text-sm font-semibold shadow-glow hover:opacity-95"
          >
            <CheckCircle2 className="h-5 w-5" /> Complete lesson (+{algo.xp} XP)
          </button>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Lessons unlock the next item in your track and award XP only once.
        </p>
      </section>

      {/* Quiz */}
      <section>
        <h2 className="font-display text-2xl font-bold mb-2">Quiz</h2>
        {quizDone ? (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5 text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" /> You've already passed this quiz.
          </div>
        ) : (
          <Quiz
            questions={content.quiz}
            onComplete={(score) => {
              if (score === content.quiz.length) markQuiz(algo.slug, quizXp);
            }}
          />
        )}
      </section>
    </article>
  );
}

export function LockedLesson({ algo, prerequisiteSlug, prerequisiteName }: { algo: Algorithm; prerequisiteSlug: string; prerequisiteName: string }) {
  return (
    <article className="space-y-6">
      <Link to="/algorithms" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> All algorithms
      </Link>
      <div className="rounded-3xl border-2 border-dashed border-border bg-card/50 p-12 text-center">
        <Lock className="mx-auto h-10 w-10 text-muted-foreground" />
        <h3 className="mt-4 font-display text-2xl font-bold">{algo.name.en} is locked</h3>
        <p className="mt-2 text-muted-foreground max-w-md mx-auto">
          Complete <span className="font-semibold text-primary">{prerequisiteName}</span> first to unlock this lesson.
        </p>
        <Link
          to="/algorithms/$slug"
          params={{ slug: prerequisiteSlug }}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow"
        >
          Open {prerequisiteName}
        </Link>
      </div>
    </article>
  );
}

export function OutOfSpecLesson({ algo }: { algo: Algorithm }) {
  return (
    <article className="space-y-6">
      <Link to="/algorithms" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> All algorithms
      </Link>
      <div className="rounded-3xl border-2 border-dashed border-border bg-card/50 p-12 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-primary" />
        <h3 className="mt-4 font-display text-2xl font-bold">Not in your specialization</h3>
        <p className="mt-2 text-muted-foreground max-w-md mx-auto">
          {algo.name.en} belongs to a different specialization track. Focus on your own track to earn XP and unlock lessons.
        </p>
        <Link to="/algorithms" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow">
          Back to my lessons
        </Link>
      </div>
    </article>
  );
}

export function ComingSoonLesson({ algo }: { algo: Algorithm }) {
  const markLesson = useAppStore((s) => s.markLessonComplete);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const done = completedLessons.includes(algo.slug);
  return (
    <article className="space-y-6">
      <Link to="/algorithms" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> All algorithms
      </Link>
      <header className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-card">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase">
          <span className="rounded-full bg-muted px-3 py-1 text-primary">{algo.category}</span>
          <span className="rounded-full bg-gradient-primary px-3 py-1 text-primary-foreground">+{algo.xp} XP</span>
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold gradient-text">{algo.name.en}</h1>
        <p className="mt-3 text-muted-foreground">{algo.summary.en}</p>
      </header>
      <div className="rounded-3xl border border-border bg-card p-8 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-primary" />
        <h3 className="mt-4 font-display text-xl font-bold">Full interactive lesson coming soon</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          The complete walkthrough is in the works. For now, you can mark this lesson complete to continue your track.
        </p>
        <div className="mt-5">
          {done ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-5 py-2.5 font-semibold">
              <CheckCircle2 className="h-5 w-5" /> Lesson completed
            </div>
          ) : (
            <button
              onClick={() => markLesson(algo.slug, algo.xp)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow"
            >
              <CheckCircle2 className="h-5 w-5" /> Complete lesson (+{algo.xp} XP)
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
