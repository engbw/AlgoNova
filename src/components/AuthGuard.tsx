import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAppStore } from "@/lib/store";

export function AuthGuard({ children, allowGuest = true, adminOnly = false }: { children: ReactNode; allowGuest?: boolean; adminOnly?: boolean }) {
  const user = useAppStore((s) => s.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate({ to: "/welcome" });
      return;
    }
    if (adminOnly && user.role !== "admin") {
      navigate({ to: "/dashboard" });
      return;
    }
    if (!allowGuest && user.role === "guest") {
      navigate({ to: "/welcome" });
      return;
    }
    if (user.role === "student" && !user.onboarded) {
      navigate({ to: "/onboarding" });
    }
  }, [user, navigate, allowGuest, adminOnly]);

  if (!user) return null;
  if (adminOnly && user.role !== "admin") return null;
  return <>{children}</>;
}
