import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAppStore } from "@/lib/store";

export function AuthGuard({ children, allowGuest = true, adminOnly = false }: { children: ReactNode; allowGuest?: boolean; adminOnly?: boolean }) {
  const user = useAppStore((s) => s.user);
  const authLoading = useAppStore((s) => s.authLoading);
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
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
  }, [user, authLoading, navigate, allowGuest, adminOnly]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!user) return null;
  if (adminOnly && user.role !== "admin") return null;
  return <>{children}</>;
}
