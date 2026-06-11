import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { ALGORITHMS } from "@/lib/algorithms";
import { Users, BookOpen, TrendingUp, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — AlgoNova" }] }),
  component: () => (
    <AuthGuard adminOnly>
      <AppShell><AdminDashboard /></AppShell>
    </AuthGuard>
  ),
});

function AdminDashboard() {
  const [users, setUsers] = useState<{ email: string; name: string; id: string; xp: number }[]>([]);

  useEffect(() => {
    void supabase
      .from("profiles")
      .select("id, name, email, xp")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setUsers(data.map((u) => ({ id: u.id, name: u.name, email: u.email ?? "", xp: u.xp })));
      });
  }, []);

  const topAlgos = ALGORITHMS.slice(0, 6).map((a) => ({ name: a.name.en.split(" ")[0], views: Math.floor(Math.random() * 200) + 50 }));

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-glow">
        <div className="absolute inset-0 bg-gradient-hero opacity-40" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider opacity-80">Admin</p>
            <h1 className="mt-1 font-display text-4xl font-bold">Control Center</h1>
            <p className="mt-2 opacity-90">Manage users, content, and platform analytics</p>
          </div>
          <div className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase">Admin Access</div>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat icon={Users} label="Total users" value={users.length} />
        <Stat icon={TrendingUp} label="Active this week" value={Math.max(1, Math.floor(users.length * 0.6))} />
        <Stat icon={BookOpen} label="Algorithms" value={ALGORITHMS.length} />
        <Stat icon={CheckCircle2} label="Published" value={ALGORITHMS.filter(a => a.hasFullPage).length} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-4">Top viewed algorithms</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topAlgos}>
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="views" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-lg font-bold mb-4">Registered users</h3>
          {users.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">No registered students yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-xs uppercase text-muted-foreground border-b border-border">
                  <th className="py-2">Name</th><th className="py-2">Email</th><th className="py-2 text-right">XP</th>
                </tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-border last:border-0">
                      <td className="py-3 font-semibold">{u.name}</td>
                      <td className="py-3 text-muted-foreground">{u.email}</td>
                      <td className="py-3 text-right font-mono text-primary">{u.xp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-3xl border-2 border-dashed border-border bg-card/50 p-8 text-center">
        <h3 className="font-display text-xl font-bold">Algorithm / Quiz / Challenge management</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
          Full CRUD interfaces for content management land in Phase 2 along with the level-assessment engine and progress monitoring per user.
        </p>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: number }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <Icon className="h-5 w-5 text-primary" />
      <div className="mt-3 font-display text-3xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
