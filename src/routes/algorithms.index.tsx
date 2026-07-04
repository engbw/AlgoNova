import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { ALGORITHMS, type Category, getTrack, lockedBy, findAlgorithm, getSpecCategories } from "@/lib/algorithms";
import { Search, Lock, Sparkles, CheckCircle2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useTr } from "@/lib/i18n";

export const Route = createFileRoute("/algorithms/")({
  head: () => ({ meta: [{ title: "Algorithms — AlgoNova" }] }),
  component: () => (
    <AuthGuard>
      <AppShell><AlgosIndex /></AppShell>
    </AuthGuard>
  ),
});

const CATEGORY_LABELS: Record<Category, string> = {
  foundations: "Foundations",
  "data-structures": "Data Structures",
  sorting: "Sorting",
  searching: "Searching",
  graph: "Graphs",
  ai: "AI",
  security: "Security",
  game: "Game",
};

const SPEC_LABELS: Record<string, string> = {
  all: "Core", se: "SE", ai: "AI", cs: "Security", gd: "Game Dev",
};

function AlgosIndex() {
  const { t, i18n } = useTranslation();
  const tr = useTr();
  const lang = i18n.language as "en" | "ar";
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"all" | Category>("all");
  const completed = useAppStore((s) => s.completedLessons);
  const passed = useAppStore((s) => s.passedQuizzes);
  const user = useAppStore((s) => s.user);
  const isAdmin = user?.role === "admin";
  const isGuest = user?.role === "guest";
  const bypass = isAdmin || isGuest;
  const spec = user?.specialization;

  const allowedCategories: Category[] = useMemo(
    () => (bypass ? (Object.keys(CATEGORY_LABELS) as Category[]) : getSpecCategories(spec)),
    [bypass, spec],
  );

  const visible = useMemo(() => {
    if (bypass) return ALGORITHMS;
    // Students see only their track, in track order.
    return getTrack(spec).map((slug) => findAlgorithm(slug)!).filter(Boolean);
  }, [bypass, spec]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return visible.filter((a) => {
      if (!allowedCategories.includes(a.category)) return false;
      if (cat !== "all" && a.category !== cat) return false;
      if (!needle) return true;
      return a.name.en.toLowerCase().includes(needle) || a.name.ar.includes(needle) || a.category.includes(needle);
    });
  }, [visible, q, cat, allowedCategories]);

  const CATEGORIES: { key: "all" | Category; label: string }[] = [
    { key: "all", label: tr("All") },
    ...allowedCategories.map((c) => ({ key: c, label: tr(CATEGORY_LABELS[c]) })),
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-4xl font-bold"><span className="gradient-text">{t("algorithms")}</span></h1>
        <p className="mt-2 text-muted-foreground">
          {isAdmin
            ? tr("Admin view — every lesson across all specializations.")
            : tr("Your specialization track. Complete lessons in order to unlock the next.")}
        </p>
      </div>

      <div className="sticky top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 glass border-b border-border/60 mb-6">
        <div className="relative">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tr("Search by name, category…")}
            className="w-full h-11 rounded-2xl bg-card border border-border ps-10 pe-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button key={c.key} onClick={() => setCat(c.key)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                cat === c.key ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">{tr("No algorithms match your search.")}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a, i) => {
          const isDone = completed.includes(a.slug);
          const blocker = bypass ? null : lockedBy(a.slug, spec, completed, passed);
          const locked = !!blocker;
          const prevAlgo = blocker ? findAlgorithm(blocker) : null;
          const prevName = prevAlgo ? prevAlgo.name[lang] : null;


          const cardInner = (
            <div className={`group block h-full relative overflow-hidden rounded-3xl border p-5 shadow-card transition ${
              locked
                ? "border-border bg-muted/30 opacity-60 cursor-not-allowed"
                : "border-border bg-card hover:shadow-glow hover:border-primary/40"
            }`}>
              <div className="absolute -top-12 -end-12 h-32 w-32 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-15 blur-2xl transition" />
              <div className="relative flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  {tr(a.category)}
                </div>
                <div className="flex items-center gap-1.5">
                  {isAdmin && (
                    <span className="rounded-full bg-primary/10 text-primary px-2 py-0.5 text-[10px] font-bold uppercase">
                      {tr(SPEC_LABELS[a.specialization])}
                    </span>
                  )}
                  <DifficultyBadge d={a.difficulty} />
                </div>
              </div>
              <h3 className="relative mt-3 font-display text-lg font-bold flex items-center gap-2">
                {locked && <Lock className="h-4 w-4 text-muted-foreground" />}
                {a.name[lang]}
              </h3>
              <p className="relative mt-1.5 text-sm text-muted-foreground line-clamp-2">{a.summary[lang]}</p>
              <div className="relative mt-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-primary">+{a.xp} XP</span>
                {isDone ? (
                  <span className="text-emerald-500 font-semibold inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> {tr("Completed")}
                  </span>
                ) : locked ? (
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    {tr("Complete")} <span className="font-semibold">{prevName}</span> {tr("first")}
                  </span>
                ) : a.hasFullPage ? (
                  <span className="inline-flex items-center gap-1 text-primary font-semibold">
                    <Sparkles className="h-3 w-3" /> {tr("Interactive")}
                  </span>
                ) : (
                  <span className="text-muted-foreground">{tr("Preview")}</span>
                )}
              </div>
            </div>
          );

          return (
            <motion.div key={a.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
              {locked ? (
                <div title={`${tr("Complete")} ${prevName} ${tr("first")}`}>{cardInner}</div>
              ) : (
                <Link to="/algorithms/$slug" params={{ slug: a.slug }}>{cardInner}</Link>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function DifficultyBadge({ d }: { d: "easy" | "medium" | "hard" }) {
  const tr = useTr();
  const colors = {
    easy: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    medium: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    hard: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  } as const;
  return <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${colors[d]}`}>{tr(d)}</span>;
}
