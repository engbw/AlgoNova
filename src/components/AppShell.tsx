import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useAppStore, getLevel } from "@/lib/store";
import { useEffect, type ReactNode } from "react";
import { Moon, Sun, LogOut, Sparkles, LayoutDashboard, BookOpen, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const user = useAppStore((s) => s.user);
  const lang = useAppStore((s) => s.lang);
  const theme = useAppStore((s) => s.theme);
  const setLang = useAppStore((s) => s.setLang);
  const setTheme = useAppStore((s) => s.setTheme);
  const logout = useAppStore((s) => s.logout);
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    if (typeof document !== "undefined") {
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [lang, theme, i18n]);

  const lvl = user ? getLevel(user.xp) : null;
  const isAdmin = user?.role === "admin";

  async function handleLogout() {
    await logout();
    navigate({ to: "/welcome" });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 glass border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link to="/dashboard" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="gradient-text">{t("brand")}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 ms-4">
            {!isAdmin && (
              <>
                <NavLink to="/dashboard" active={pathname === "/dashboard"}>
                  <LayoutDashboard className="h-4 w-4" /> {t("dashboard")}
                </NavLink>
                <NavLink to="/algorithms" active={pathname.startsWith("/algorithms")}>
                  <BookOpen className="h-4 w-4" /> {t("algorithms")}
                </NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink to="/admin" active={pathname.startsWith("/admin")}>
                <Shield className="h-4 w-4" /> {t("adminPanel")}
              </NavLink>
            )}
          </nav>

          <div className="ms-auto flex items-center gap-2">
            {user?.role === "student" && lvl && (
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold">
                <span className="gradient-text">{user.xp} XP</span>
                <span className="text-muted-foreground">· {t(lvl.key)}</span>
              </div>
            )}
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-bold hover:bg-muted transition"
              aria-label="Toggle language"
            >
              {lang === "en" ? "AR" : "EN"}
            </button>
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="rounded-lg border border-border bg-card p-2 hover:bg-muted transition"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            {user && (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{t("logout")}</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {user?.role === "guest" && (
        <div className="bg-gradient-primary text-primary-foreground text-center text-sm py-2 px-4">
          {t("guestBanner")}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-24 md:pb-12">{children}</main>

      {/* Mobile bottom nav */}
      {!isAdmin && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-border/60 grid grid-cols-2">
          <Link to="/dashboard" className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${pathname === "/dashboard" ? "text-primary" : "text-muted-foreground"}`}>
            <LayoutDashboard className="h-5 w-5" />
            {t("dashboard")}
          </Link>
          <Link to="/algorithms" className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${pathname.startsWith("/algorithms") ? "text-primary" : "text-muted-foreground"}`}>
            <BookOpen className="h-5 w-5" />
            {t("algorithms")}
          </Link>
        </nav>
      )}
    </div>
  );
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
        active ? "bg-muted text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      }`}
    >
      {children}
    </Link>
  );
}
