import { supabase } from "@/integrations/supabase/client";

export interface DayBucket {
  date: string;          // YYYY-MM-DD (local)
  label: string;         // Mon, Tue, …
  lessons: number;
  quizzes: number;
  xp: number;
  total: number;
}

export interface ActivitySummary {
  streak: number;
  longest: number;
  totalDays: number;
  days: DayBucket[];     // last 7, oldest → newest
  totalEvents: number;
}

function localDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export async function fetchActivitySummary(userId: string): Promise<ActivitySummary> {
  const since = new Date();
  since.setDate(since.getDate() - 60);
  const { data, error } = await supabase
    .from("activity_events")
    .select("kind,xp,created_at")
    .eq("user_id", userId)
    .gte("created_at", since.toISOString())
    .order("created_at", { ascending: true });
  if (error) throw error;

  const events = data ?? [];
  const byDay = new Map<string, { lessons: number; quizzes: number; xp: number; total: number }>();
  for (const ev of events) {
    const key = localDateKey(new Date(ev.created_at));
    const bucket = byDay.get(key) ?? { lessons: 0, quizzes: 0, xp: 0, total: 0 };
    if (ev.kind === "lesson") bucket.lessons++;
    if (ev.kind === "quiz")   bucket.quizzes++;
    bucket.xp += ev.xp ?? 0;
    bucket.total++;
    byDay.set(key, bucket);
  }

  // Streak: count consecutive days back from today (or yesterday if no activity today yet).
  const today = new Date();
  let streak = 0;
  const cursor = new Date(today);
  // If no event today, start counting from yesterday so a fresh login doesn't reset the streak.
  if (!byDay.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (byDay.has(localDateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Longest streak across the 60-day window.
  const keys = Array.from(byDay.keys()).sort();
  let longest = 0, run = 0;
  let prev: Date | null = null;
  for (const k of keys) {
    const d = new Date(k);
    if (prev && (d.getTime() - prev.getTime()) === 86400000) run++;
    else run = 1;
    longest = Math.max(longest, run);
    prev = d;
  }

  // Last 7 days, oldest → newest.
  const days: DayBucket[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = localDateKey(d);
    const bucket = byDay.get(key) ?? { lessons: 0, quizzes: 0, xp: 0, total: 0 };
    days.push({ date: key, label: DAY_LABELS[d.getDay()], ...bucket });
  }

  return { streak, longest, totalDays: byDay.size, days, totalEvents: events.length };
}
