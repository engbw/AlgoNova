import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { ALGORITHMS } from "@/lib/algorithms";
import {
  Users, BookOpen, TrendingUp, CheckCircle2, Award, Activity as ActivityIcon,
  Download, Search, Layers,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { useTr } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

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
  completed_lessons: string[]; passed_quizzes: string[]; solved_challenges: string[];
  specialization: string | null; placement_level: string | null;
  updated_at: string; created_at: string;
};

type ActivityRow = {
  id: string; user_id: string; kind: string; slug: string | null;
  xp: number; created_at: string;
};

type SortKey = "name" | "xp" | "lessons" | "updated";

function AdminDashboard() {
  const tr = useTr();
  const [rows, setRows] = useState<AdminRow[]>([]);
  const [activity, setActivity] = useState<ActivityRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters (Users tab)
  const [query, setQuery] = useState("");
  const [specFilter, setSpecFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("updated");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Filter (Activity tab)
  const [kindFilter, setKindFilter] = useState<string>("all");

  useEffect(() => {
    (async () => {
      const [profRes, actRes] = await Promise.all([
        supabase.from("profiles")
          .select("id, name, email, xp, completed_lessons, passed_quizzes, solved_challenges, specialization, placement_level, updated_at, created_at")
          .order("updated_at", { ascending: false }),
        supabase.from("activity_events")
          .select("id, user_id, kind, slug, xp, created_at")
          .order("created_at", { ascending: false })
          .limit(200),
      ]);
      if (profRes.data) setRows(profRes.data as unknown as AdminRow[]);
      if (actRes.data) setActivity(actRes.data as unknown as ActivityRow[]);
      setLoading(false);
    })();
  }, []);

  const userById = useMemo(() => {
    const m = new Map<string, AdminRow>();
    for (const r of rows) m.set(r.id, r);
    return m;
  }, [rows]);

  // ── Aggregate stats ─────────────────────────────────────────────────────
  const totalUsers = rows.length;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const activeThisWeek = rows.filter((r) => new Date(r.updated_at).getTime() >= weekAgo).length;
  const totalXp = rows.reduce((s, r) => s + (r.xp ?? 0), 0);
  const avgXp = totalUsers ? Math.round(totalXp / totalUsers) : 0;
  const totalQuizzesPassed = rows.reduce((s, r) => s + (r.passed_quizzes?.length ?? 0), 0);
  const totalLessonsDone = rows.reduce((s, r) => s + (r.completed_lessons?.length ?? 0), 0);
  const totalAlgorithms = ALGORITHMS.length;
  const publishedAlgorithms = ALGORITHMS.filter((a) => a.hasFullPage).length;
  const totalAssessments = activity.filter((a) => a.kind === "assessment").length;

  const topAlgos = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of rows) for (const slug of r.completed_lessons ?? []) counts.set(slug, (counts.get(slug) ?? 0) + 1);
    return ALGORITHMS
      .map((a) => ({ slug: a.slug, name: a.name.en.split(" ")[0], completions: counts.get(a.slug) ?? 0 }))
      .sort((a, b) => b.completions - a.completions)
      .slice(0, 8);
  }, [rows]);

  // ── Users tab ───────────────────────────────────────────────────────────
  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = rows.filter((r) => {
      if (specFilter !== "all" && (r.specialization ?? "") !== specFilter) return false;
      if (levelFilter !== "all" && (r.placement_level ?? "") !== levelFilter) return false;
      if (!q) return true;
      return r.name.toLowerCase().includes(q) || (r.email ?? "").toLowerCase().includes(q);
    });
    const dir = sortDir === "asc" ? 1 : -1;
    out.sort((a, b) => {
      switch (sortKey) {
        case "name": return a.name.localeCompare(b.name) * dir;
        case "xp": return (a.xp - b.xp) * dir;
        case "lessons": return ((a.completed_lessons?.length ?? 0) - (b.completed_lessons?.length ?? 0)) * dir;
        case "updated":
        default:
          return (new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()) * dir;
      }
    });
    return out;
  }, [rows, query, specFilter, levelFilter, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (sortKey === k) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(k); setSortDir(k === "name" ? "asc" : "desc"); }
  }

  function exportUsersCsv() {
    const header = ["Name", "Email", "Specialization", "Level", "XP", "Lessons", "Quizzes", "Challenges", "Joined", "Last active"];
    const lines = [header.join(",")];
    for (const r of filteredUsers) {
      const cells = [
        r.name, r.email ?? "", r.specialization ?? "", r.placement_level ?? "",
        String(r.xp), String(r.completed_lessons?.length ?? 0),
        String(r.passed_quizzes?.length ?? 0), String(r.solved_challenges?.length ?? 0),
        r.created_at, r.updated_at,
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`);
      lines.push(cells.join(","));
    }
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `algonova-users-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }

  // ── Activity tab ────────────────────────────────────────────────────────
  const filteredActivity = useMemo(() => {
    return kindFilter === "all" ? activity : activity.filter((a) => a.kind === kindFilter);
  }, [activity, kindFilter]);

  // ── Content tab ─────────────────────────────────────────────────────────
  const contentByCategory = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of rows) for (const slug of r.completed_lessons ?? []) counts.set(slug, (counts.get(slug) ?? 0) + 1);
    const groups = new Map<string, { slug: string; name: string; completions: number; published: boolean; difficulty: string }[]>();
    for (const a of ALGORITHMS) {
      const arr = groups.get(a.category) ?? [];
      arr.push({
        slug: a.slug, name: a.name.en,
        completions: counts.get(a.slug) ?? 0,
        published: !!a.hasFullPage, difficulty: a.difficulty,
      });
      groups.set(a.category, arr);
    }
    return Array.from(groups.entries());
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Users} label={tr("Total users")} value={totalUsers} loading={loading} />
        <Stat icon={TrendingUp} label={tr("Active this week")} value={activeThisWeek} loading={loading} />
        <Stat icon={Award} label={tr("Total XP earned")} value={totalXp} loading={loading} />
        <Stat icon={CheckCircle2} label={tr("Avg XP / user")} value={avgXp} loading={loading} />
        <Stat icon={BookOpen} label={tr("Lessons completed")} value={totalLessonsDone} loading={loading} />
        <Stat icon={CheckCircle2} label={tr("Quizzes passed")} value={totalQuizzesPassed} loading={loading} />
        <Stat icon={ActivityIcon} label={tr("Assessments taken")} value={totalAssessments} loading={loading} />
        <Stat icon={Layers} label={tr("Published lessons")} value={`${publishedAlgorithms}/${totalAlgorithms}`} />
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">{tr("Overview")}</TabsTrigger>
          <TabsTrigger value="users">{tr("Users")}</TabsTrigger>
          <TabsTrigger value="activity">{tr("Activity")}</TabsTrigger>
          <TabsTrigger value="content">{tr("Content")}</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="mt-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-lg font-bold mb-1">{tr("Most completed lessons")}</h3>
            <p className="text-xs text-muted-foreground mb-4">{tr("Real completion counts across all students.")}</p>
            <div className="h-72">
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
        </TabsContent>

        {/* Users */}
        <TabsContent value="users" className="mt-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex flex-wrap items-end gap-3 mb-4">
              <div className="flex-1 min-w-[200px]">
                <label className="text-xs text-muted-foreground">{tr("Search")}</label>
                <div className="relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder={tr("Search by name or email…")} className="ps-9" />
                </div>
              </div>
              <div className="w-40">
                <label className="text-xs text-muted-foreground">{tr("Specialization")}</label>
                <Select value={specFilter} onValueChange={setSpecFilter}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{tr("All")}</SelectItem>
                    <SelectItem value="se">SE</SelectItem>
                    <SelectItem value="ai">AI</SelectItem>
                    <SelectItem value="cs">CS</SelectItem>
                    <SelectItem value="gd">GD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="w-40">
                <label className="text-xs text-muted-foreground">{tr("Level")}</label>
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{tr("All")}</SelectItem>
                    <SelectItem value="beginner">{tr("beginner")}</SelectItem>
                    <SelectItem value="intermediate">{tr("intermediate")}</SelectItem>
                    <SelectItem value="advanced">{tr("advanced")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" size="sm" onClick={exportUsersCsv} className="gap-1.5">
                <Download className="h-4 w-4" /> {tr("Export CSV")}
              </Button>
            </div>

            <div className="text-xs text-muted-foreground mb-2">
              {tr("Showing")} {filteredUsers.length} / {rows.length}
            </div>

            {loading ? (
              <p className="text-sm text-muted-foreground py-8 text-center">{tr("Loading…")}</p>
            ) : filteredUsers.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">{tr("No results.")}</p>
            ) : (
              <div className="overflow-x-auto max-h-[28rem]">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border">
                      <Th onClick={() => toggleSort("name")} active={sortKey === "name"} dir={sortDir}>{tr("Name")}</Th>
                      <th className="py-2">{tr("Email")}</th>
                      <th className="py-2">{tr("Spec")}</th>
                      <th className="py-2">{tr("Level")}</th>
                      <Th onClick={() => toggleSort("lessons")} active={sortKey === "lessons"} dir={sortDir} className="text-right">{tr("Lessons")}</Th>
                      <Th onClick={() => toggleSort("xp")} active={sortKey === "xp"} dir={sortDir} className="text-right">{tr("XP")}</Th>
                      <Th onClick={() => toggleSort("updated")} active={sortKey === "updated"} dir={sortDir}>{tr("Last active")}</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="border-b border-border last:border-0">
                        <td className="py-2 font-semibold">{u.name}</td>
                        <td className="py-2 text-muted-foreground text-xs">{u.email}</td>
                        <td className="py-2 text-muted-foreground uppercase text-xs">{u.specialization ?? "—"}</td>
                        <td className="py-2 text-muted-foreground capitalize text-xs">{u.placement_level ? tr(u.placement_level) : "—"}</td>
                        <td className="py-2 text-right text-xs">{(u.completed_lessons ?? []).length}</td>
                        <td className="py-2 text-right font-mono text-primary">{u.xp}</td>
                        <td className="py-2 text-muted-foreground text-xs">{new Date(u.updated_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Activity */}
        <TabsContent value="activity" className="mt-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-end justify-between gap-3 mb-4">
              <div>
                <h3 className="font-display text-lg font-bold">{tr("Recent activity")}</h3>
                <p className="text-xs text-muted-foreground">{tr("Latest 200 events from all users.")}</p>
              </div>
              <div className="w-44">
                <label className="text-xs text-muted-foreground">{tr("Kind")}</label>
                <Select value={kindFilter} onValueChange={setKindFilter}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{tr("All")}</SelectItem>
                    <SelectItem value="lesson">{tr("lesson")}</SelectItem>
                    <SelectItem value="quiz">{tr("quiz")}</SelectItem>
                    <SelectItem value="challenge">{tr("challenge")}</SelectItem>
                    <SelectItem value="assessment">{tr("assessment")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {loading ? (
              <p className="text-sm text-muted-foreground py-8 text-center">{tr("Loading…")}</p>
            ) : filteredActivity.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">{tr("No activity yet.")}</p>
            ) : (
              <div className="overflow-x-auto max-h-[28rem]">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card">
                    <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border">
                      <th className="py-2">{tr("When")}</th>
                      <th className="py-2">{tr("User")}</th>
                      <th className="py-2">{tr("Kind")}</th>
                      <th className="py-2">{tr("Item")}</th>
                      <th className="py-2 text-right">{tr("XP")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredActivity.map((a) => {
                      const u = userById.get(a.user_id);
                      return (
                        <tr key={a.id} className="border-b border-border last:border-0">
                          <td className="py-2 text-xs text-muted-foreground">{new Date(a.created_at).toLocaleString()}</td>
                          <td className="py-2 font-semibold">{u?.name ?? a.user_id.slice(0, 8)}</td>
                          <td className="py-2"><Badge variant="secondary" className="capitalize">{tr(a.kind)}</Badge></td>
                          <td className="py-2 text-xs text-muted-foreground">{a.slug ?? "—"}</td>
                          <td className="py-2 text-right font-mono text-primary">+{a.xp}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Content */}
        <TabsContent value="content" className="mt-6">
          <div className="space-y-4">
            {contentByCategory.map(([cat, items]) => (
              <div key={cat} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="font-display text-lg font-bold mb-3 capitalize">{tr(cat)}</h3>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((it) => (
                    <div key={it.slug} className="flex items-center justify-between rounded-xl border border-border/60 bg-background/50 px-3 py-2">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{tr(it.name)}</div>
                        <div className="text-xs text-muted-foreground capitalize">{tr(it.difficulty)}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant={it.published ? "default" : "secondary"} className="text-[10px]">
                          {it.published ? tr("Published") : tr("Draft")}
                        </Badge>
                        <span className="text-xs font-mono text-primary">{it.completions}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Stat({ icon: Icon, label, value, loading }: { icon: any; label: string; value: number | string; loading?: boolean }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <Icon className="h-5 w-5 text-primary" />
      <div className="mt-3 font-display text-3xl font-bold">{loading ? "—" : value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function Th({ children, onClick, active, dir, className = "" }:
  { children: React.ReactNode; onClick?: () => void; active?: boolean; dir?: "asc" | "desc"; className?: string }) {
  return (
    <th className={`py-2 ${className}`}>
      <button onClick={onClick} className={`inline-flex items-center gap-1 font-semibold uppercase text-xs ${active ? "text-primary" : ""}`}>
        {children}
        {active && <span aria-hidden>{dir === "asc" ? "▲" : "▼"}</span>}
      </button>
    </th>
  );
}
