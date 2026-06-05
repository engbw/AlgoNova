import { create } from "zustand";
import { persist } from "zustand/middleware";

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
  createdAt: number;
}

interface State {
  user: User | null;
  lang: Lang;
  theme: "light" | "dark";
  completedLessons: string[];
  passedQuizzes: string[];
  solvedChallenges: string[];

  login: (email: string, password: string) => { ok: boolean; error?: string; role?: Role };
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  loginGuest: () => void;
  logout: () => void;
  setSpecialization: (s: Specialization) => void;
  setLevel: (l: User["level"]) => void;
  completeOnboarding: () => void;
  addXP: (amount: number) => void;
  markLessonComplete: (slug: string) => void;
  markQuizPassed: (slug: string) => void;
  markChallengeSolved: (slug: string) => void;
  setLang: (l: Lang) => void;
  setTheme: (t: "light" | "dark") => void;
}

const ADMIN_EMAIL = "Admin@gmail.com";
const ADMIN_PASSWORD = "@DMIN@dmin";

// Simple "user db" in localStorage for demo. Real backend can replace this.
function readUsers(): Record<string, { name: string; password: string; id: string }> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("algonova:users") || "{}");
  } catch {
    return {};
  }
}
function writeUsers(u: Record<string, { name: string; password: string; id: string }>) {
  localStorage.setItem("algonova:users", JSON.stringify(u));
}

export const useAppStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      lang: "en",
      theme: "light",
      completedLessons: [],
      passedQuizzes: [],
      solvedChallenges: [],

      login: (email, password) => {
        if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({
            user: {
              id: "admin",
              name: "Administrator",
              email: ADMIN_EMAIL,
              role: "admin",
              xp: 0,
              onboarded: true,
              createdAt: Date.now(),
            },
          });
          return { ok: true, role: "admin" };
        }
        const users = readUsers();
        const rec = users[email.trim().toLowerCase()];
        if (!rec) return { ok: false, error: "No account found with that email." };
        if (rec.password !== password) return { ok: false, error: "Incorrect password." };
        set({
          user: {
            id: rec.id,
            name: rec.name,
            email: email.trim().toLowerCase(),
            role: "student",
            xp: get().user?.xp ?? 0,
            onboarded: get().user?.onboarded ?? false,
            specialization: get().user?.specialization,
            level: get().user?.level,
            createdAt: Date.now(),
          },
        });
        return { ok: true, role: "student" };
      },

      register: (name, email, password) => {
        const key = email.trim().toLowerCase();
        if (!key || !password || !name) return { ok: false, error: "All fields are required." };
        if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
        const users = readUsers();
        if (users[key]) return { ok: false, error: "An account already exists with that email." };
        const id = crypto.randomUUID();
        users[key] = { name, password, id };
        writeUsers(users);
        set({
          user: { id, name, email: key, role: "student", xp: 0, onboarded: false, createdAt: Date.now() },
          completedLessons: [],
          passedQuizzes: [],
          solvedChallenges: [],
        });
        return { ok: true };
      },

      loginGuest: () => {
        set({
          user: { id: "guest", name: "Guest", email: "", role: "guest", xp: 0, onboarded: true, createdAt: Date.now() },
        });
      },

      logout: () => set({ user: null }),

      setSpecialization: (s) => set((st) => (st.user ? { user: { ...st.user, specialization: s } } : {})),
      setLevel: (l) => set((st) => (st.user ? { user: { ...st.user, level: l } } : {})),
      completeOnboarding: () => set((st) => (st.user ? { user: { ...st.user, onboarded: true } } : {})),

      addXP: (amount) =>
        set((st) => (st.user && st.user.role === "student" ? { user: { ...st.user, xp: st.user.xp + amount } } : {})),

      markLessonComplete: (slug) =>
        set((st) => (st.completedLessons.includes(slug) ? {} : { completedLessons: [...st.completedLessons, slug] })),
      markQuizPassed: (slug) =>
        set((st) => (st.passedQuizzes.includes(slug) ? {} : { passedQuizzes: [...st.passedQuizzes, slug] })),
      markChallengeSolved: (slug) =>
        set((st) => (st.solvedChallenges.includes(slug) ? {} : { solvedChallenges: [...st.solvedChallenges, slug] })),

      setLang: (l) => {
        set({ lang: l });
        if (typeof window !== "undefined") {
          localStorage.setItem("algonova:lang", l);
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
    { name: "algonova:state", skipHydration: true },
  ),
);

export function getLevel(xp: number): { key: "novice" | "apprentice" | "engineer" | "expert" | "master"; min: number; max: number } {
  if (xp <= 500) return { key: "novice", min: 0, max: 500 };
  if (xp <= 1500) return { key: "apprentice", min: 501, max: 1500 };
  if (xp <= 3500) return { key: "engineer", min: 1501, max: 3500 };
  if (xp <= 7000) return { key: "expert", min: 3501, max: 7000 };
  return { key: "master", min: 7001, max: 7001 };
}
