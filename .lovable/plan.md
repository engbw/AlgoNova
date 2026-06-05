# AlgoNova — Build Plan

This is a very large spec (auth, onboarding, assessment, learning content for 4 specializations, interactive visualizations, quizzes, coding challenges, gamification, admin dashboard, EN/AR i18n with RTL, light/dark themes). Building all of it polished in a single pass would produce shallow results everywhere. I'll build it in clear phases, with **Phase 1 delivered now** and the rest queued for follow-up turns once you approve direction.

## Scope decisions I'm making

- **Backend**: I'll use **Lovable Cloud** (managed Postgres + auth + storage, no external setup) instead of a separate Node/Express/Prisma backend. Same capabilities, zero config. The hardcoded `Admin@gmail.com / @DMIN@dmin` admin will be seeded as a real account with an `admin` role in a `user_roles` table (secure pattern — never role-on-profile).
- **Guest mode**: client-only, no DB writes, banner prompts signup.
- **Visualizations**: custom React + Framer Motion (Arrays, Sorting, Searching, Trees, Graphs, etc.) — not a generic library.
- **Code editor**: Monaco for challenges.
- **i18n**: react-i18next with full RTL via `dir="rtl"` on `<html>`.
- **Content**: I'll write real algorithm content (explanations, pseudocode, Python/JS/C++, quizzes) incrementally — Phase 1 ships Foundations + 2–3 core algorithms fully built as the quality bar; remaining algorithms get added in later phases.

## Phase 1 — Ships this turn

1. Design system in `src/styles.css` — purple gradient palette, Space Grotesk + Inter + JetBrains Mono, glassmorphism tokens, light default + dark toggle, RTL-safe.
2. Lovable Cloud enabled; schema: `profiles`, `user_roles` (enum: admin/student), `specializations`, `user_progress`, `xp_events`, `achievements`, `assessment_results`. RLS + GRANTs.
3. Welcome/Auth split-screen page (no splash) with EN/AR toggle, gradient hero, animated SVG illustration, Login / Register / Guest buttons. Hardcoded admin credential check → admin dashboard.
4. Auth flow with persistent session (Supabase handles JWT in localStorage), auto-login on return, logout in navbar.
5. Onboarding (one-time per student): specialization picker (4 cards) + path choice (Assessment vs From Scratch).
6. App shell: top navbar (logo, search, lang toggle, theme toggle, profile menu), mobile bottom tabs, route structure.
7. Student dashboard skeleton: welcome banner, XP bar, level badge, continue-learning card, progress rings per phase, weekly chart.
8. Algorithms index page with search + filter chips.
9. **One fully built algorithm page** as the quality reference: **Bubble Sort** — explanation (EN+AR), interactive animated visualization with play/pause/step controls and custom input, pseudocode, Python/JS/C++ tabs, complexity chart, 5-question quiz with green/red feedback, Monaco challenge with test cases.
10. Admin dashboard shell (auth-gated by role): overview stats, user table (read), placeholder for algorithm/quiz/challenge CRUD.
11. i18n wiring (EN + AR) for all Phase 1 UI strings; RTL flips layout correctly.
12. 404 page, toasts, skeleton loaders.

## Phase 2 — Next turn (after you confirm Phase 1)

- Level assessment engine + 20+ questions per specialization
- Lesson locking/unlocking logic + progress persistence
- 5–8 more algorithm pages (Binary Search, Linear Search, Stack, Queue, Linked List, BFS, DFS, Quick Sort) at the same quality bar
- Achievements engine + streak calendar
- Admin CRUD for algorithms/quizzes/challenges (functional forms writing to DB)

## Phase 3 — Following turn

- Remaining Foundations + Data Structures content
- Full specialization tracks (Dijkstra, A*, K-Means, RSA, Pathfinding, etc.)
- Advanced visualizations (trees, graphs, neural nets)
- Admin analytics charts wired to real data
- Polish pass on animations, empty states, edge cases

## Technical notes

- Stack stays on the project template: **TanStack Start (not React Router DOM/Vite-only)**, TanStack Query, Tailwind v4, shadcn/ui, Framer Motion, Monaco, Recharts, react-i18next, Zustand for ephemeral UI state.
- Auth uses Supabase (via Lovable Cloud) — not custom JWT/Express. Sessions persist automatically.
- Admin login: when email+password match the hardcoded admin, we still authenticate through Supabase against a seeded admin account (so RLS works). I'll seed it via migration.

## What I need from you

Two quick confirmations before I start building Phase 1:

1. **OK to use Lovable Cloud** instead of standalone Node/Express/Prisma/PostgreSQL? (Strongly recommended — otherwise this can't actually run in your preview.)
2. **OK with the phased delivery** (Phase 1 ships now with Bubble Sort as the quality reference, more algorithms added per turn)? Or do you want me to ship lots of algorithm pages with lighter content in Phase 1 instead?
