import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { useTr } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowRight, Brain, Network, Cpu, Zap } from "lucide-react";
import welcomeIllustration from "@/assets/algoo-cropped.png.asset.json";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to AlgoNova" },
      { name: "description", content: "Sign in or register with a username to start learning." },
    ],
  }),
  component: WelcomePage,
});

type Mode = "intro" | "login" | "register";

function WelcomePage() {
  const { t, i18n } = useTranslation();
  const tr = useTr();
  const navigate = useNavigate();
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  const user = useAppStore((s) => s.user);
  const signIn = useAppStore((s) => s.signIn);
  const signUp = useAppStore((s) => s.signUp);
  const loginGuest = useAppStore((s) => s.loginGuest);
  const [mode, setMode] = useState<Mode>("intro");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    if (typeof document !== "undefined") {
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
    }
  }, [lang, i18n]);

  useEffect(() => {
    if (user) {
      if (user.role === "admin") navigate({ to: "/admin" });
      else if (user.role === "student" && !user.onboarded) navigate({ to: "/onboarding" });
      else navigate({ to: "/dashboard" });
    }
  }, [user, navigate]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await signIn(username, password);
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || tr("Login failed"));
      return;
    }
    toast.success(tr("Welcome back!"));
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await signUp(username, password);
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || tr("Registration failed"));
      return;
    }
    toast.success(tr("Account created!"));
  }

  return (
    <div className="min-h-screen bg-background bg-gradient-hero relative overflow-hidden">
      <button
        onClick={() => setLang(lang === "en" ? "ar" : "en")}
        className="absolute top-5 end-5 z-20 rounded-full glass px-4 py-2 text-xs font-bold hover:scale-105 transition"
      >
        {lang === "en" ? "العربية" : "English"}
      </button>

      <div className="grid min-h-screen md:grid-cols-2">
        <div className="flex items-center justify-center p-6 sm:p-12 order-2 md:order-1">
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              {mode === "intro" && (
                <motion.div key="intro" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-primary">
                    <Zap className="h-3 w-3" /> {tr("Interactive learning · v1.0")}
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
                        <div className="text-[11px] font-semibold text-muted-foreground">{tr(label)}</div>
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
                    <Label>{t("username")}</Label>
                    <Input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder={tr("your_username")} autoComplete="username" />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("password")}</Label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {submitting ? tr("Signing in…") : t("signIn")}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    {tr("No account?")}{" "}
                    <button type="button" onClick={() => setMode("register")} className="text-primary font-semibold hover:underline">
                      {t("register")}
                    </button>
                  </p>
                </motion.form>
              )}

              {mode === "register" && (
                <motion.form key="register" onSubmit={handleRegister} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <button type="button" onClick={() => setMode("intro")} className="text-sm text-muted-foreground hover:text-primary">← {t("back")}</button>
                  <h2 className="font-display text-3xl font-bold gradient-text">{t("register")}</h2>
                  <div className="space-y-2">
                    <Label>{t("username")}</Label>
                    <Input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder={tr("3+ chars, letters/numbers/_")} autoComplete="username" minLength={3} />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("password")}</Label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
                    <p className="text-xs text-muted-foreground">{tr("At least 6 characters.")}</p>
                  </div>
                  <Button type="submit" disabled={submitting} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {submitting ? tr("Creating account…") : t("signUp")}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    {tr("No email verification required — you'll be signed in immediately.")}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="relative hidden md:flex items-center justify-center p-6 lg:p-10 order-1 md:order-2 bg-[#F3F0FF] dark:bg-primary/10">
          <img src={welcomeIllustration.url} alt={tr("Student learning algorithms on a laptop")} className="w-full h-auto max-h-[85vh] object-contain drop-shadow-xl" />
        </div>

        <div className="md:hidden order-1 px-4 py-6 flex justify-center bg-[#F3F0FF] dark:bg-primary/10">
          <img src={welcomeIllustration.url} alt={tr("Student learning algorithms on a laptop")} className="mx-auto w-full max-w-md h-auto object-contain drop-shadow-lg" />
        </div>
      </div>
    </div>
  );
}
