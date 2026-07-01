import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export type Specialization = "se" | "ai" | "cs" | "gd";
export type Role = "admin" | "student" | "guest";
export type Lang = "en" | "ar";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  specialization?: Specialization;
  level?: "beginner" | "intermediate" | "advanced";
  xp: number;
  onboarded: boolean;
  assessmentScore?: number | null;
  placementLevel?: string | null;
  recommendedStartLesson?: string | null;
}

export interface AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  placementLevel: "beginner" | "intermediate" | "advanced";
  recommendedStartLesson: string;
  strengths: string[];
  weaknesses: string[];
  /** Lessons (and their quizzes) granted as already-mastered (only for advanced placement). */
  grantedLessons: string[];
  answers: { question: string; correct: boolean; topic: string }[];
}

interface State {
  user: User | null;
  authLoading: boolean;
  lang: Lang;
  theme: "light" | "dark";
  completedLessons: string[];
  passedQuizzes: string[];
  solvedChallenges: string[];

  signIn: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginGuest: () => void;
  logout: () => Promise<void>;
  hydrateFromSession: () => Promise<void>;

  setSpecialization: (s: Specialization) => Promise<void>;
  setLevel: (l: User["level"]) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  markLessonComplete: (slug: string, xp: number) => Promise<void>;
  markQuizPassed: (slug: string, xp: number) => Promise<void>;
  markChallengeSolved: (slug: string, xp: number) => Promise<void>;
  saveAssessment: (result: AssessmentResult) => Promise<void>;

  setLang: (l: Lang) => void;
  setTheme: (t: "light" | "dark") => void;
}

function usernameToEmail(raw: string): string {
  const u = raw.trim().toLowerCase();
  if (u === "admin") return "admin@gmail.com";
  return `${u}@algonova.local`;
}

function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

function validateUsername(u: string): string | null {
  if (!u) return "Username is required.";
  if (u.length < 3) return "Username must be at least 3 characters.";
  if (!/^[a-z0-9_]+$/i.test(u)) return "Username can only contain letters, numbers, and underscores.";
  return null;
}

async function loadProfile(userId: string, email: string | undefined) {
  const [profileRes, rolesRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", userId),
  ]);
  if (profileRes.error) throw profileRes.error;
  if (rolesRes.error) throw rolesRes.error;
  const profile = profileRes.data;
  const roles = rolesRes.data ?? [];
  const isAdmin = roles.some((r) => r.role === "admin");
  const role: Role = isAdmin ? "admin" : "student";
  return {
    user: {
      id: userId,
      name: profile?.name || email?.split("@")[0] || "",
      email: profile?.email || email || "",
      role,
      specialization: (profile?.specialization as Specialization | null) ?? undefined,
      level: (profile?.level as User["level"]) ?? undefined,
      xp: profile?.xp ?? 0,
      onboarded: profile?.onboarded ?? (isAdmin ? true : false),
      assessmentScore: profile?.assessment_score ?? null,
      placementLevel: profile?.placement_level ?? null,
      recommendedStartLesson: profile?.recommended_start_lesson ?? null,
    } as User,
    completedLessons: profile?.completed_lessons ?? [],
    passedQuizzes: profile?.passed_quizzes ?? [],
    solvedChallenges: profile?.solved_challenges ?? [],
  };
}

export const useAppStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      authLoading: true,
      lang: "en",
      theme: "light",
      completedLessons: [],
      passedQuizzes: [],
      solvedChallenges: [],

      hydrateFromSession: async () => {
        try {
          const { data, error } = await supabase.auth.getSession();
          if (error) throw error;
          const session = data.session;
          if (!session?.user) {
            if (get().user?.role !== "guest") {
              set({ user: null, completedLessons: [], passedQuizzes: [], solvedChallenges: [] });
            }
            set({ authLoading: false });
            return;
          }
          const loaded = await loadProfile(session.user.id, session.user.email);
          set({ ...loaded, authLoading: false });
        } catch (e) {
          console.error("[hydrate] failed", e);
          if (typeof window !== "undefined") {
            toast.error("Failed to load your progress", { description: e instanceof Error ? e.message : String(e) });
          }
          set({ authLoading: false });
        }
      },

      signIn: async (username, password) => {
        const u = normalizeUsername(username);
        const v = validateUsername(u);
        if (v) return { ok: false, error: v };
        const { error } = await supabase.auth.signInWithPassword({ email: usernameToEmail(u), password });
        if (error) return { ok: false, error: "Invalid username or password." };
        await get().hydrateFromSession();
        return { ok: true };
      },

      signUp: async (username, password) => {
        const u = normalizeUsername(username);
        const v = validateUsername(u);
        if (v) return { ok: false, error: v };
        if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
        const { data, error } = await supabase.auth.signUp({
          email: usernameToEmail(u),
          password,
          options: { data: { name: u } },
        });
        if (error) {
          const msg = error.message.toLowerCase().includes("registered")
            ? "That username is already taken."
            : error.message;
          return { ok: false, error: msg };
        }
        if (!data.session) {
          const res = await supabase.auth.signInWithPassword({ email: usernameToEmail(u), password });
          if (res.error) return { ok: false, error: res.error.message };
        }
        await get().hydrateFromSession();
        return { ok: true };
      },

      loginGuest: () => {
        set({
          user: { id: "guest", name: "Guest", email: "", role: "guest", xp: 0, onboarded: true, specialization: "se" },
          completedLessons: [], passedQuizzes: [], solvedChallenges: [], authLoading: false,
        });
      },

      logout: async () => {
        const wasGuest = get().user?.role === "guest";
        if (!wasGuest) await supabase.auth.signOut();
        set({ user: null, completedLessons: [], passedQuizzes: [], solvedChallenges: [] });
      },

      setSpecialization: async (s) => {
        const u = get().user;
        if (!u) return;
        set({ user: { ...u, specialization: s } });
        if (u.role === "guest") return;
        await supabase.from("profiles").update({ specialization: s }).eq("id", u.id);
      },

      setLevel: async (l) => {
        const u = get().user;
        if (!u) return;
        set({ user: { ...u, level: l } });
        if (u.role === "guest") return;
        await supabase.from("profiles").update({ level: l ?? null }).eq("id", u.id);
      },

      completeOnboarding: async () => {
        const u = get().user;
        if (!u) return;
        set({ user: { ...u, onboarded: true } });
        if (u.role === "guest") return;
        await supabase.from("profiles").update({ onboarded: true }).eq("id", u.id);
      },

      markLessonComplete: async (slug, xp) => {
        const u = get().user;
        if (!u) return;
        if (u.role === "guest") return; // guests: no persisted progress
        const cur = get().completedLessons;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        const newXp = u.role === "student" ? u.xp + xp : u.xp;
        const earned = u.role === "student" ? xp : 0;
        set({ completedLessons: next, user: { ...u, xp: newXp } });
        if (u.role === "student") toast.success(`+${xp} XP — lesson complete`);
        if (u.role !== "guest") {
          await supabase.from("profiles").update({ completed_lessons: next, xp: newXp }).eq("id", u.id);
          await supabase.from("activity_events").insert({ user_id: u.id, kind: "lesson", slug, xp: earned });
        }
      },

      markQuizPassed: async (slug, xp) => {
        const u = get().user;
        if (!u) return;
        const cur = get().passedQuizzes;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        const newXp = u.role === "student" ? u.xp + xp : u.xp;
        const earned = u.role === "student" ? xp : 0;
        set({ passedQuizzes: next, user: { ...u, xp: newXp } });
        if (u.role === "student") toast.success(`+${xp} XP — quiz passed!`);
        if (u.role !== "guest") {
          await supabase.from("profiles").update({ passed_quizzes: next, xp: newXp }).eq("id", u.id);
          await supabase.from("activity_events").insert({ user_id: u.id, kind: "quiz", slug, xp: earned });
        }
      },

      markChallengeSolved: async (slug, xp) => {
        const u = get().user;
        if (!u) return;
        const cur = get().solvedChallenges;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        const newXp = u.role === "student" ? u.xp + xp : u.xp;
        const earned = u.role === "student" ? xp : 0;
        set({ solvedChallenges: next, user: { ...u, xp: newXp } });
        if (u.role === "student") toast.success(`+${xp} XP — challenge solved!`);
        if (u.role !== "guest") {
          await supabase.from("profiles").update({ solved_challenges: next, xp: newXp }).eq("id", u.id);
          await supabase.from("activity_events").insert({ user_id: u.id, kind: "challenge", slug, xp: earned });
        }
      },

      saveAssessment: async (result) => {
        const u = get().user;
        if (!u || u.role === "guest") return;
        // Merge granted lessons (advanced placement) into local + DB state.
        const mergedLessons = Array.from(new Set([...get().completedLessons, ...result.grantedLessons]));
        const mergedQuizzes = Array.from(new Set([...get().passedQuizzes, ...result.grantedLessons]));
        set({
          completedLessons: mergedLessons,
          passedQuizzes: mergedQuizzes,
          user: {
            ...u,
            level: result.placementLevel,
            assessmentScore: result.score,
            placementLevel: result.placementLevel,
            recommendedStartLesson: result.recommendedStartLesson,
            onboarded: true,
          },
        });
        await supabase.from("profiles").update({
          level: result.placementLevel,
          assessment_score: result.score,
          placement_level: result.placementLevel,
          recommended_start_lesson: result.recommendedStartLesson,
          completed_lessons: mergedLessons,
          passed_quizzes: mergedQuizzes,
          onboarded: true,
        }).eq("id", u.id);
        await supabase.from("placement_assessments").insert({
          user_id: u.id,
          specialization: u.specialization ?? "se",
          score: result.score,
          total: result.total,
          percentage: result.percentage,
          placement_level: result.placementLevel,
          recommended_start_lesson: result.recommendedStartLesson,
          strengths: result.strengths,
          weaknesses: result.weaknesses,
          answers: result.answers,
        });
        await supabase.from("activity_events").insert({ user_id: u.id, kind: "assessment", slug: null, xp: 0 });
      },

      setLang: (l) => {
        set({ lang: l });
        if (typeof window !== "undefined") {
          document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
          document.documentElement.lang = l;
        }
      },
      setTheme: (t) => {
        set({ theme: t });
        if (typeof window !== "undefined") {
          document.documentElement.classList.toggle("dark", t === "dark");
        }
      },
    }),
    {
      name: "algonova:state",
      skipHydration: true,
      partialize: (s) => ({ lang: s.lang, theme: s.theme }),
    },
  ),
);

export function getLevel(xp: number): { key: "novice" | "apprentice" | "engineer" | "expert" | "master"; min: number; max: number } {
  if (xp <= 500) return { key: "novice", min: 0, max: 500 };
  if (xp <= 1500) return { key: "apprentice", min: 501, max: 1500 };
  if (xp <= 3500) return { key: "engineer", min: 1501, max: 3500 };
  if (xp <= 7000) return { key: "expert", min: 3501, max: 7000 };
  return { key: "master", min: 7001, max: 7001 };
}
