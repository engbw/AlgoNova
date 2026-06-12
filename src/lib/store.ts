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
}

interface State {
  user: User | null;
  authLoading: boolean;
  lang: Lang;
  theme: "light" | "dark";
  completedLessons: string[];
  passedQuizzes: string[];
  solvedChallenges: string[];

  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signInGoogle: () => Promise<{ ok: boolean; error?: string }>;
  loginGuest: () => void;
  logout: () => Promise<void>;
  hydrateFromSession: () => Promise<void>;

  setSpecialization: (s: Specialization) => Promise<void>;
  setLevel: (l: User["level"]) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  addXP: (amount: number) => Promise<void>;
  markLessonComplete: (slug: string) => Promise<void>;
  markQuizPassed: (slug: string) => Promise<void>;
  markChallengeSolved: (slug: string) => Promise<void>;

  setLang: (l: Lang) => void;
  setTheme: (t: "light" | "dark") => void;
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
          // Validate shape
          const okXp = typeof loaded.user.xp === "number" && !Number.isNaN(loaded.user.xp);
          const okLessons = Array.isArray(loaded.completedLessons);
          const okQuizzes = Array.isArray(loaded.passedQuizzes);
          if (!okXp || !okLessons || !okQuizzes) {
            throw new Error(
              `Invalid profile shape (xp=${okXp}, lessons=${okLessons}, quizzes=${okQuizzes})`,
            );
          }
          set({ ...loaded, authLoading: false });
          if (typeof console !== "undefined") {
            console.info("[hydrate] loaded profile", {
              xp: loaded.user.xp,
              completedLessons: loaded.completedLessons.length,
              passedQuizzes: loaded.passedQuizzes.length,
            });
          }
        } catch (e) {
          const msg = e instanceof Error ? e.message : String(e);
          console.error("[hydrate] failed", e);
          if (typeof window !== "undefined") {
            toast.error("Failed to load your progress", { description: msg });
          }
          set({ authLoading: false });
        }
      },

      signIn: async (email, password) => {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) return { ok: false, error: error.message };
        await get().hydrateFromSession();
        return { ok: true };
      },

      signUp: async (name, email, password) => {
        if (!name || !email || !password) return { ok: false, error: "All fields are required." };
        if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { name },
            emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
          },
        });
        if (error) return { ok: false, error: error.message };
        if (!data.session) {
          return { ok: false, error: "Check your email to confirm your account, then sign in." };
        }
        await get().hydrateFromSession();
        return { ok: true };
      },

      signInGoogle: async () => {
        const { lovable } = await import("@/integrations/lovable");
        const res = await lovable.auth.signInWithOAuth("google", {
          redirect_uri: typeof window !== "undefined" ? window.location.origin : undefined,
        });
        if (res.error) {
          const msg = res.error instanceof Error ? res.error.message : String(res.error);
          return { ok: false, error: msg };
        }
        if (!(res as { redirected?: boolean }).redirected) {
          await get().hydrateFromSession();
        }
        return { ok: true };
      },

      loginGuest: () => {
        set({
          user: { id: "guest", name: "Guest", email: "", role: "guest", xp: 0, onboarded: true },
          completedLessons: [],
          passedQuizzes: [],
          solvedChallenges: [],
          authLoading: false,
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

      addXP: async (amount) => {
        const u = get().user;
        if (!u || u.role !== "student") return;
        const newXp = u.xp + amount;
        set({ user: { ...u, xp: newXp } });
        await supabase.from("profiles").update({ xp: newXp }).eq("id", u.id);
      },

      markLessonComplete: async (slug) => {
        const cur = get().completedLessons;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        set({ completedLessons: next });
        const u = get().user;
        if (u && u.role !== "guest") {
          await supabase.from("profiles").update({ completed_lessons: next }).eq("id", u.id);
        }
      },

      markQuizPassed: async (slug) => {
        const cur = get().passedQuizzes;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        set({ passedQuizzes: next });
        const u = get().user;
        if (u && u.role !== "guest") {
          await supabase.from("profiles").update({ passed_quizzes: next }).eq("id", u.id);
        }
      },

      markChallengeSolved: async (slug) => {
        const cur = get().solvedChallenges;
        if (cur.includes(slug)) return;
        const next = [...cur, slug];
        set({ solvedChallenges: next });
        const u = get().user;
        if (u && u.role !== "guest") {
          await supabase.from("profiles").update({ solved_challenges: next }).eq("id", u.id);
        }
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
