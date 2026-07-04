import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useAppStore, getLevel } from "@/lib/store";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { motion } from "framer-motion";
import { getTrackAlgos, findAlgorithm } from "@/lib/algorithms";
import { fetchActivitySummary, type ActivitySummary } from "@/lib/activity";
import { useEffect, useState } from "react";
import { useTr } from "@/lib/i18n";

import { ArrowRight, Trophy, Flame, BookOpen, CheckCircle2, Calendar } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — AlgoNova" }] }),
  component: () => (
    <AuthGuard>
      <AppShell><Dashboard /></AppShell>
    </AuthGuard>
  ),
});

function Dashboard() {
  const { t, i18n } = useTranslation();
  const tr = useTr();
  const user = useAppStore((s) => s.user)!;
  const completedLessonsRaw = useAppStore((s) => s.completedLessons);
  const passedQuizzesRaw = useAppStore((s) => s.passedQuizzes);
  const solvedChallengesRaw = useAppStore((s) => s.solvedChallenges);
  const isGuest = user.role === "guest";
  // Guests never accumulate progress or XP — always render zeros.
  const completedLessons = isGuest ? [] : completedLessonsRaw;
  const passedQuizzes = isGuest ? [] : passedQuizzesRaw;
  const solvedChallenges = isGuest ? [] : solvedChallengesRaw;
  const lvl = getLevel(user.xp);
  const pct = user.role === "student" ? Math.min(100, ((user.xp - lvl.min) / Math.max(1, lvl.max - lvl.min)) * 100) : 0;

  const lang = i18n.language as "en" | "ar";

  const [activity, setActivity] = useState<ActivitySummary | null>(null);
  useEffect(() => {
    if (isGuest) return;
    let cancelled = false;
    fetchActivitySummary(user.id).then((s) => { if (!cancelled) setActivity(s); }).catch((e) => console.error("[activity]", e));
    return () => { cancelled = true; };
  }, [user.id, isGuest, completedLessons.length, passedQuizzes.length, solvedChallenges.length]);

  
  // Continue Learning = recommended lesson from assessment (if not yet done),
  // else first incomplete lesson in the user's specialization track.
  const trackAlgos = getTrackAlgos(user.specialization);
  const recommended = user.recommendedStartLesson ? findAlgorithm(user.recommendedStartLesson) : undefined;
  const continueAlgo =
    (recommended && !completedLessons.includes(recommended.slug) ? recommended : undefined) ||
    trackAlgos.find((a) => !completedLessons.includes(a.slug)) ||
    trackAlgos[0] ||
    findAlgorithm("logic-basics")!;


  const trackDone = trackAlgos.filter((a) => completedLessons.includes(a.slug)).length;
  const phases = [
    {
      name: tr("My Track"),
      total: trackAlgos.length,
      done: trackDone,
    },
    {
      name: tr("Foundations"),
      total: trackAlgos.filter((a) => a.category === "foundations").length,
      done: trackAlgos.filter((a) => a.category === "foundations" && completedLessons.includes(a.slug)).length,
    },
    {
      name: tr("Data Structures"),
      total: trackAlgos.filter((a) => a.category === "data-structures").length,
      done: trackAlgos.filter((a) => a.category === "data-structures" && completedLessons.includes(a.slug)).length,
    },
    {
      name: tr("Algorithms"),
      total: trackAlgos.filter((a) => ["sorting", "searching", "graph", "ai", "security", "game"].includes(a.category)).length,
      done: trackAlgos.filter((a) => ["sorting", "searching", "graph", "ai", "security", "game"].includes(a.category) && completedLessons.includes(a.slug)).length,
    },
  ].filter((p) => p.total > 0);

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-primary p-6 sm:p-8 text-primary-foreground shadow-glow">
        <div className="absolute inset-0 bg-gradient-hero opacity-40" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm opacity-90">{t("helloName")} 👋</p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold">{isGuest ? tr("Guest") : user.name}</h1>
            {!isGuest && user.specialization && (
              <p className="mt-2 text-sm opacity-90 capitalize">{t(user.specialization)}</p>
            )}
          </div>
          {user.role === "student" && (
            <div className="text-end min-w-[200px]">
              <div className="text-xs uppercase tracking-wider opacity-80">{t(lvl.key)}</div>
              <div className="text-3xl font-display font-bold">{user.xp} XP</div>
              <div className="mt-2 h-2 w-48 rounded-full bg-white/20 overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }}
                  className="h-full bg-white rounded-full" />
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={BookOpen} label={t("lessonsCompleted")} value={completedLessons.length} accent="text-violet-500" />
        <StatCard icon={CheckCircle2} label={t("quizzesPassed")} value={passedQuizzes.length} accent="text-emerald-500" />
        <StatCard icon={Trophy} label={t("challengesSolved")} value={solvedChallenges.length} accent="text-amber-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Continue learning */}
        <Link to="/algorithms/$slug" params={{ slug: continueAlgo.slug }}
          className="lg:col-span-2 group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition">
          <div className="absolute -top-16 -end-16 h-48 w-48 rounded-full bg-gradient-primary opacity-10 blur-3xl group-hover:opacity-20 transition" />
          <div className="relative">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">{isGuest ? tr("Start Learning") : t("continueLearning")}</div>
            <h3 className="mt-2 font-display text-2xl font-bold">{continueAlgo.name[lang]}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{continueAlgo.summary[lang]}</p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              {isGuest ? tr("Start") : tr("Continue")} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition rtl:rotate-180" />
            </div>
          </div>
        </Link>

        {/* Streak (real) */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-500" />
            <span className="font-semibold">{tr("Streak")}</span>
          </div>
          {user.role === "guest" ? (
            <>
              <div className="mt-3 font-display text-4xl font-bold gradient-text">—</div>
              <p className="mt-1 text-xs text-muted-foreground">{tr("Sign in to start tracking your streak.")}</p>
            </>
          ) : !activity ? (
            <>
              <div className="mt-3 h-10 w-20 rounded bg-muted animate-pulse" />
              <p className="mt-1 text-xs text-muted-foreground">{tr("Loading your activity…")}</p>
            </>
          ) : (
            <>
              <div className="mt-3 font-display text-4xl font-bold gradient-text">{activity.streak} {activity.streak === 1 ? tr("day") : tr("days")}</div>
              <p className="mt-1 text-xs text-muted-foreground">
                {tr("Longest:")} {activity.longest} {activity.longest === 1 ? tr("day") : tr("days")} · {tr("Active days:")} {activity.totalDays}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Phase progress + weekly */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-4">{t("overallProgress")}</h3>
          <div className="space-y-4">
            {phases.map((p) => {
              const pct = (p.done / p.total) * 100;
              return (
                <div key={p.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-muted-foreground">{p.done}/{p.total}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }}
                      className="h-full bg-gradient-primary rounded-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly activity (real) */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold">{tr("This week")}</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">{tr("Lessons, quizzes, and XP per day — last 7 days.")}</p>
          {user.role === "guest" ? (
            <p className="text-sm text-muted-foreground">{tr("Sign in to see your activity chart.")}</p>
          ) : !activity ? (
            <div className="h-32 rounded bg-muted animate-pulse" />
          ) : (
            <WeeklyChart activity={activity} />
          )}
        </div>
      </div>

      {/* Placement */}
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-display text-lg font-bold mb-1">{tr("Your placement")}</h3>
        <p className="text-xs text-muted-foreground mb-4">{tr("Based on your assessment.")}</p>
        {user.placementLevel ? (
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-semibold capitalize">
              {t(user.placementLevel)}
            </div>
            {typeof user.assessmentScore === "number" && (
              <p className="text-sm text-muted-foreground">{tr("Score:")} <span className="font-mono font-bold text-foreground">{user.assessmentScore}</span></p>
            )}
            {recommended && (
              <p className="text-sm text-muted-foreground">
                {tr("Recommended start:")} <span className="font-semibold text-foreground">{recommended.name[lang]}</span>
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">{tr("Take the placement assessment to get a recommended starting lesson.")}</p>
            <Link to="/assessment" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-glow">
              {tr("Take assessment")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function WeeklyChart({ activity }: { activity: ActivitySummary }) {
  const tr = useTr();
  const max = Math.max(1, ...activity.days.map((d) => d.lessons + d.quizzes));
  const totalXp = activity.days.reduce((s, d) => s + d.xp, 0);
  const totalLessons = activity.days.reduce((s, d) => s + d.lessons, 0);
  const totalQuizzes = activity.days.reduce((s, d) => s + d.quizzes, 0);
  return (
    <div>
      <div className="flex items-end justify-between gap-2 h-32">
        {activity.days.map((d) => {
          const totalH = ((d.lessons + d.quizzes) / max) * 100;
          const lessonH = d.lessons + d.quizzes > 0 ? (d.lessons / (d.lessons + d.quizzes)) * totalH : 0;
          const quizH = totalH - lessonH;
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5" title={`${d.date}: ${d.lessons} · ${d.quizzes} · ${d.xp} XP`}>
              <div className="text-[10px] font-mono font-bold text-muted-foreground h-3">{d.lessons + d.quizzes || ""}</div>
              <div className="w-full flex flex-col-reverse h-24 rounded-md overflow-hidden bg-muted/40">
                {lessonH > 0 && <div className="bg-primary" style={{ height: `${lessonH}%` }} />}
                {quizH > 0 && <div className="bg-emerald-500" style={{ height: `${quizH}%` }} />}
              </div>
              <div className="text-[10px] font-semibold text-muted-foreground">{d.label}</div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex gap-4 text-xs flex-wrap items-center">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-primary" />{tr("Lessons")} ({totalLessons})</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />{tr("Quizzes")} ({totalQuizzes})</span>
        <span className="ms-auto font-mono font-bold text-primary">+{totalXp} {tr("XP this week")}</span>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent }: { icon: any; label: string; value: number; accent: string }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <Icon className={`h-6 w-6 ${accent}`} />
      <div className="mt-3 font-display text-3xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
}
