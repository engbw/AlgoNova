import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore, type Specialization } from "@/lib/store";
import { Code2, Brain, Shield, Gamepad2, Rocket, ClipboardCheck, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Get started — AlgoNova" }] }),
  component: OnboardingPage,
});

function OnboardingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAppStore((s) => s.user);
  const setSpec = useAppStore((s) => s.setSpecialization);
  const setLevel = useAppStore((s) => s.setLevel);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const [step, setStep] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<Specialization | null>(null);

  if (!user) { navigate({ to: "/welcome" }); return null; }
  if (user.role !== "student") { navigate({ to: "/dashboard" }); return null; }

  const specs: { id: Specialization; icon: typeof Code2; titleKey: string; descKey: string; tint: string }[] = [
    { id: "se", icon: Code2, titleKey: "se", descKey: "seDesc", tint: "from-violet-500 to-fuchsia-500" },
    { id: "ai", icon: Brain, titleKey: "ai", descKey: "aiDesc", tint: "from-pink-500 to-rose-500" },
    { id: "cs", icon: Shield, titleKey: "cs", descKey: "csDesc", tint: "from-cyan-500 to-blue-500" },
    { id: "gd", icon: Gamepad2, titleKey: "gd", descKey: "gdDesc", tint: "from-emerald-500 to-teal-500" },
  ];

  function pickSpec(id: Specialization) {
    setSelected(id);
    setSpec(id);
    setTimeout(() => setStep(2), 400);
  }

  function startScratch() {
    setLevel("beginner");
    completeOnboarding();
    toast.success("Let's begin from Foundations");
    navigate({ to: "/algorithms" });
  }

  function takeAssessment() {
    // Phase 2 will implement the assessment engine; for now place at intermediate
    setLevel("intermediate");
    completeOnboarding();
    toast.success("Assessment coming soon — placed at Intermediate for now");
    navigate({ to: "/algorithms" });
  }

  return (
    <div className="min-h-screen bg-background bg-gradient-hero">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:py-20">
        <div className="mb-12 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <span className={step === 1 ? "text-primary" : ""}>1. Specialization</span>
          <span>→</span>
          <span className={step === 2 ? "text-primary" : ""}>2. Path</span>
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold gradient-text">{t("specQuestion")}</h1>
            <p className="mt-3 text-muted-foreground">Pick the track that aligns with your goals — you can dive into others later.</p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {specs.map(({ id, icon: Icon, titleKey, descKey, tint }) => (
                <motion.button
                  key={id}
                  onClick={() => pickSpec(id)}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group text-start relative overflow-hidden rounded-3xl border-2 p-6 sm:p-8 transition shadow-card ${
                    selected === id ? "border-primary glow" : "border-border bg-card hover:border-primary/60"
                  }`}
                >
                  <div className={`absolute -top-12 -end-12 h-40 w-40 rounded-full bg-gradient-to-br ${tint} opacity-15 blur-2xl group-hover:opacity-30 transition`} />
                  <div className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-glow`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="relative mt-5 font-display text-xl font-bold">{t(titleKey)}</h3>
                  <p className="relative mt-2 text-sm text-muted-foreground">{t(descKey)}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold gradient-text">{t("pathQuestion")}</h1>
            <p className="mt-3 text-muted-foreground">Both paths give you full access — pick what feels right.</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <PathCard
                icon={ClipboardCheck}
                title={t("takeAssessment")}
                desc={t("takeAssessmentDesc")}
                onClick={takeAssessment}
                accent="from-fuchsia-500 to-violet-600"
              />
              <PathCard
                icon={Rocket}
                title={t("startScratch")}
                desc={t("startScratchDesc")}
                onClick={startScratch}
                accent="from-violet-500 to-cyan-500"
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function PathCard({ icon: Icon, title, desc, onClick, accent }: { icon: any; title: string; desc: string; onClick: () => void; accent: string }) {
  return (
    <motion.button onClick={onClick} whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}
      className="group text-start relative overflow-hidden rounded-3xl border-2 border-border bg-card p-8 shadow-card hover:border-primary/60 transition">
      <div className={`absolute -top-16 -end-16 h-48 w-48 rounded-full bg-gradient-to-br ${accent} opacity-15 blur-3xl group-hover:opacity-30 transition`} />
      <div className={`relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-glow`}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="relative mt-5 font-display text-xl font-bold">{title}</h3>
      <p className="relative mt-2 text-sm text-muted-foreground">{desc}</p>
      <div className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        Choose this path <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition rtl:rotate-180" />
      </div>
    </motion.button>
  );
}
