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
import welcomeIllustration from "@/assets/welcome-illustration-v2.png.asset.json";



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
  const signIn = useAppStore((s) => s.signIn);
  const signUp = useAppStore((s) => s.signUp);
  const signInGoogle = useAppStore((s) => s.signInGoogle);
  const loginGuest = useAppStore((s) => s.loginGuest);
  const [mode, setMode] = useState<Mode>("intro");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await signIn(email, password);
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || "Login failed");
      return;
    }
    toast.success("Welcome back!");
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await signUp(name, email, password);
    setSubmitting(false);
    if (!res.ok) {
      toast.error(res.error || "Registration failed");
      return;
    }
    toast.success("Account created!");
  }

  async function handleGoogle() {
    setSubmitting(true);
    const res = await signInGoogle();
    setSubmitting(false);
    if (!res.ok) toast.error(res.error || "Google sign-in failed");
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

      <div className="grid min-h-screen md:grid-cols-2">
        {/* LEFT — auth */}
        <div className="flex items-center justify-center p-6 sm:p-12 order-2 md:order-1">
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
                    <Button
                      type="button"
                      onClick={handleGoogle}
                      disabled={submitting}
                      variant="outline"
                      className="w-full h-12 border-2 text-base font-semibold hover:bg-muted flex items-center justify-center gap-2"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A10.99 10.99 0 0 0 1 12c0 1.77.42 3.45 1.18 4.94l3.66-2.84z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
                      </svg>
                      Continue with Google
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
                  <Button type="submit" disabled={submitting} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {submitting ? "Signing in…" : t("signIn")}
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
                  <Button type="submit" disabled={submitting} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow font-semibold">
                    {submitting ? "Creating account…" : t("signUp")}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT — illustration */}
        <div
          className="relative hidden md:flex items-center justify-center p-8 order-1 md:order-2"
          style={{ backgroundColor: "#F3F0FF" }}
        >
          <img
            src={welcomeIllustration.url}
            alt="Student learning algorithms on a laptop"
            className="w-full max-w-2xl h-auto object-contain"
          />
        </div>

        {/* Mobile illustration */}
        <div
          className="md:hidden order-1 px-6 py-8 flex justify-center"
          style={{ backgroundColor: "#F3F0FF" }}
        >
          <img
            src={welcomeIllustration.url}
            alt="Student learning algorithms on a laptop"
            className="mx-auto w-full max-w-sm h-auto object-contain"
          />
        </div>

      </div>
    </div>
  );
}

