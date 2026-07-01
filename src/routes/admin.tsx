import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { ALGORITHMS } from "@/lib/algorithms";
import { Users, BookOpen, TrendingUp, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { useTr } from "@/lib/i18n";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — AlgoNova" }] }),
  component: () => (
    <AuthGuard adminOnly>
      <AppShell><AdminDashboard /></AppShell>
    </AuthGuard>
  ),
});

type AdminRow = {
  id: string; name: string; email: string; xp: number;
  completed_lessons: string[]; passed_quizzes: string[];
  specialization: string | null; placement_level: string | null;
  updated_at: string; created_at: string;
};

function AdminDashboard() {
  const tr = useTr();
  const [rows, setRows] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void supabase
      .from("profiles")
      .select("id, name, email, xp, completed_lessons, passed_quizzes, specialization, placement_level, updated_at, created_at")
      .order("updated_at", { ascending: false })
      .then(({ data }) => {
        if (data) setRows(data as unknown as AdminRow[]);
        setLoading(false);
      });
  }, []);

  // ── Real metrics from Supabase ────────────────────────────────────────────
  const totalUsers = rows.length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const activeThisWeek = rows.filter((r) => new Date(r.updated_at).getTime() >= weekAgo).length;
  const totalAlgorithms = ALGORITHMS.length;
  const publishedAlgorithms = ALGORITHMS.filter((a) => a.hasFullPage).length;

  // Real "top viewed" proxy: how many users completed each lesson.
  const topAlgos = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of rows) for (const slug of r.completed_lessons ?? []) counts.set(slug, (counts.get(slug) ?? 0) + 1);
    return ALGORITHMS
      .map((a) => ({ slug: a.slug, name: a.name.en.split(" ")[0], completions: counts.get(a.slug) ?? 0 }))
      .sort((a, b) => b.completions - a.completions)
      .slice(0, 8);
  }, [rows]);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-glow">
        <div className="absolute inset-0 bg-gradient-hero opacity-40" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider opacity-80">{tr("Admin")}</p>
            <h1 className="mt-1 font-display text-4xl font-bold">{tr("Control Center")}</h1>
            <p className="mt-2 opacity-90">{tr("Real-time platform metrics from your database")}</p>
          </div>
          <div className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase">{tr("Admin Access")}</div>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat icon={Users} label={tr("Total users")} value={totalUsers} loading={loading} />
        <Stat icon={TrendingUp} label={tr("Active this week")} value={activeThisWeek} loading={loading} />
        <Stat icon={BookOpen} label={tr("Algorithms")} value={totalAlgorithms} />
        <Stat icon={CheckCircle2} label={tr("Published lessons")} value={publishedAlgorithms} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-1">{tr("Most completed lessons")}</h3>
          <p className="text-xs text-muted-foreground mb-4">{tr("Real completion counts across all students.")}</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topAlgos}>
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} allowDecimals={false} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="completions" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-4">{tr("Registered users")}</h3>
          {loading ? (
            <p className="text-sm text-muted-foreground py-8 text-center">{tr("Loading…")}</p>
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">{tr("No registered students yet.")}</p>
          ) : (
            <div className="overflow-x-auto max-h-72">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-card"><tr className="text-left text-xs uppercase text-muted-foreground border-b border-border">
                  <th className="py-2">{tr("Name")}</th><th className="py-2">{tr("Spec")}</th><th className="py-2">{tr("Level")}</th>
                  <th className="py-2 text-right">{tr("Lessons")}</th><th className="py-2 text-right">{tr("XP")}</th>
                </tr></thead>
                <tbody>
                  {rows.map((u) => (
                    <tr key={u.id} className="border-b border-border last:border-0">
                      <td className="py-2 font-semibold">{u.name}</td>
                      <td className="py-2 text-muted-foreground uppercase text-xs">{u.specialization ?? "—"}</td>
                      <td className="py-2 text-muted-foreground capitalize text-xs">{u.placement_level ? tr(u.placement_level) : "—"}</td>
                      <td className="py-2 text-right text-xs">{(u.completed_lessons ?? []).length}</td>
                      <td className="py-2 text-right font-mono text-primary">{u.xp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, loading }: { icon: any; label: string; value: number; loading?: boolean }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <Icon className="h-5 w-5 text-primary" />
      <div className="mt-3 font-display text-3xl font-bold">{loading ? "—" : value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
