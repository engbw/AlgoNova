import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight, Brain, Network, Cpu, Zap } from "lucide-react";
import welcomeIllustration from "@/assets/welcome-illustration.jpg.asset.json";



export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to AlgoNova" },
      { name: "description", content: "Sign in, register, or continue as a guest to explore AlgoNova." },
    ],
  }),
  component: WelcomePage,
});

type Mode = "intro" | "login" | "register";

function WelcomePage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  const user = useAppStore((s) => s.user);
  const login = useAppStore((s) => s.login);
  const register = useAppStore((s) => s.register);
  const loginGuest = useAppStore((s) => s.loginGuest);
  const [mode, setMode] = useState<Mode>("intro");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    if (typeof document !== "undefined") {
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    }
  }, [lang, i18n]);

  // Auto-redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin") navigate({ to: "/admin" });
      else if (user.role === "student" && !user.onboarded) navigate({ to: "/onboarding" });
      else navigate({ to: "/dashboard" });
    }
  }, [user, navigate]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      toast.error(res.error || "Login failed");
      return;
    }
    toast.success("Welcome back!");
    if (res.role === "admin") navigate({ to: "/admin" });
    else navigate({ to: "/dashboard" });
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const res = register(name, email, password);
    if (!res.ok) {
      toast.error(res.error || "Registration failed");
      return;
    }
    toast.success("Account created!");
    navigate({ to: "/onboarding" });
  }

  return (
    <div className="min-h-screen bg-background bg-gradient-hero relative overflow-hidden">
      {/* Language toggle */}
      <button
        onClick={() => setLang(lang === "en" ? "ar" : "en")}
        className="absolute top-5 end-5 z-20 rounded-full glass px-4 py-2 text-xs font-bold hover:scale-105 transition"
      >
        {lang === "en" ? "العربية" : "English"}
      </button>

      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT — auth */}
        <div className="flex items-center justify-center p-6 sm:p-12 order-2 lg:order-1">
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              {mode === "intro" && (
                <motion.div key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
                    <Zap className="h-3 w-3" /> Interactive learning · v1.0
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
                    <span className="gradient-text">{t("welcome")}</span>
                  </h1>
                  <p className="mt-3 text-muted-foreground text-lg">{t("tagline")}</p>

                  <div className="mt-8 space-y-3">
                    <Button onClick={() => setMode("login")} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-95 text-base font-semibold">
                      {t("login")}
                    </Button>
                    <Button onClick={() => setMode("register")} variant="outline" className="w-full h-12 border-2 text-base font-semibold hover:bg-muted">
                      {t("registerCta")}
                    </Button>
                    <button
                      onClick={() => { loginGuest(); navigate({ to: "/dashboard" }); }}
                      className="w-full h-12 flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition group"
                    >
                      {t("guest")}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition rtl:rotate-180" />
                    </button>
                  </div>

                  <div className="mt-10 grid grid-cols-3 gap-3 text-center">
                    {[
                      { icon: Brain, label: "20+ Algorithms" },
                      { icon: Network, label: "4 Tracks" },
                      { icon: Cpu, label: "Interactive" },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="rounded-2xl bg-card/60 border border-border/60 p-3">
                        <Icon className="mx-auto h-5 w-5 text-primary mb-1" />
                        <div className="text-[11px] font-semibold text-muted-foreground">{label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {mode === "login" && (
                <motion.form key="login" onSubmit={handleLogin} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <button type="button" onClick={() => setMode("intro")} className="text-sm text-muted-foreground hover:text-primary">← {t("back")}</button>
                  <h2 className="font-display text-3xl font-bold gradient-text">{t("login")}</h2>
                  <div className="space-y-2">
                    <Label>{t("email")}</Label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("password")}</Label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {t("signIn")}
                  </Button>
                </motion.form>
              )}

              {mode === "register" && (
                <motion.form key="register" onSubmit={handleRegister} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <button type="button" onClick={() => setMode("intro")} className="text-sm text-muted-foreground hover:text-primary">← {t("back")}</button>
                  <h2 className="font-display text-3xl font-bold gradient-text">{t("register")}</h2>
                  <div className="space-y-2">
                    <Label>{t("name")}</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("email")}</Label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("password")}</Label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {t("signUp")}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT — illustration */}
        <div className="relative hidden lg:flex items-center justify-center p-12 order-1 lg:order-2 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-95" />
          <div className="absolute inset-0 bg-gradient-hero opacity-60" />
          <BrainIllustration />
        </div>

        {/* Mobile illustration */}
        <div className="lg:hidden order-1 relative bg-gradient-primary p-8 pt-20 pb-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative h-48"><BrainIllustration small /></div>
        </div>
      </div>
    </div>
  );
}

function BrainIllustration({ small = false }: { small?: boolean }) {
  const nodes = [
    { x: 50, y: 30, r: 6 }, { x: 25, y: 50, r: 5 }, { x: 75, y: 50, r: 5 },
    { x: 15, y: 75, r: 4 }, { x: 40, y: 80, r: 4 }, { x: 60, y: 80, r: 4 }, { x: 85, y: 75, r: 4 },
    { x: 30, y: 20, r: 3 }, { x: 70, y: 20, r: 3 },
  ];
  const edges: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [0, 7], [0, 8], [4, 5],
  ];
  return (
    <svg viewBox="0 0 100 100" className={`relative z-10 ${small ? "w-full h-full" : "w-full max-w-lg"} drop-shadow-2xl`}>
      <defs>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0.6" />
        </radialGradient>
      </defs>
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="white" strokeOpacity="0.6" strokeWidth="0.4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: i * 0.08, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i} cx={n.x} cy={n.y} r={n.r}
          fill="url(#nodeGrad)" stroke="white" strokeWidth="0.3"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2.5 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.2 }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
        />
      ))}
      <motion.text x="50" y="55" textAnchor="middle" fill="white" fontSize="3.5" fontWeight="700" fontFamily="Space Grotesk" opacity={0.9}
        animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity }}>
        ALGO · NOVA
      </motion.text>
    </svg>
  );
}
