# AlgoNova — Software Requirements Specification

An algorithms learning platform with role-based dashboards, mastery-based
progression, gamified XP, bilingual interface (English / Arabic), and
placement-based personalization.

The requirements below are derived from features actually implemented in
the current codebase.

---

## 1. Functional Requirements

### 1.1 Authentication & Accounts
- **FR-1.1** Users can create an account with a **username** and password
  (usernames are normalized and mapped internally to an email address).
- **FR-1.2** Users can sign in with the same username and password.
- **FR-1.3** Sign-up validates that the username is 3+ chars, alphanumeric /
  underscore, and that the password is 6+ chars.
- **FR-1.4** On sign-up, a `profiles` row and a `user_roles` row are created
  automatically via a database trigger (`handle_new_user`).
- **FR-1.5** The account `admin@gmail.com` is automatically granted the
  `admin` role and marked as onboarded.
- **FR-1.6** Session is persisted and rehydrated on page reload
  (`hydrateFromSession`); a loading spinner is shown until hydration
  completes.
- **FR-1.7** Users can sign out; the local store is cleared and they are
  routed back to the welcome screen.

### 1.2 Guest Mode
- **FR-2.1** Anyone can enter the app as a **Guest** without registration.
- **FR-2.2** Guests can browse all algorithms across specializations.
- **FR-2.3** Guests do **not** persist XP, lesson completion, quiz results,
  or assessments (progress is in-memory only).
- **FR-2.4** A persistent banner reminds guests to sign up to save progress.
- **FR-2.5** Guests are shown as "Guest" in English and "زائر" in Arabic,
  with no specialization label.

### 1.3 Onboarding & Placement
- **FR-3.1** New students choose a **specialization**: Software Engineering
  (SE), Artificial Intelligence (AI), Cybersecurity (CS), or Game
  Development (GD).
- **FR-3.2** Students choose to either **take a placement assessment** or
  **start from scratch** with foundations.
- **FR-3.3** The placement assessment generates questions based on the
  chosen specialization.
- **FR-3.4** Results compute a score, percentage, placement level
  (beginner / intermediate / advanced), a list of strengths and weaknesses,
  and a recommended starting lesson.
- **FR-3.5** Advanced-placement students receive **granted lessons and
  quizzes** merged into their completed list (mastery credit).
- **FR-3.6** Assessment results are persisted to `placement_assessments`
  and reflected on the profile (`level`, `placement_level`, `assessment_score`,
  `recommended_start_lesson`).
- **FR-3.7** `AuthGuard` routes non-onboarded students to `/onboarding`.

### 1.4 Algorithms & Lessons
- **FR-4.1** The platform exposes a curated catalog of algorithms
  (`ALGORITHMS`) grouped by category: foundations, data-structures,
  sorting, searching, graph, AI, security, game.
- **FR-4.2** Each algorithm has: slug, bilingual name, category,
  specialization, difficulty (easy / medium / hard), XP reward, bilingual
  summary, and a publish flag (`hasFullPage`).
- **FR-4.3** Users can browse the algorithms index with search and
  category / specialization filters.
- **FR-4.4** Each published algorithm has a lesson page rendered via
  `LessonShell` with interactive step-by-step visualizations
  (e.g. `BubbleSortViz`, `StepPlayer`).
- **FR-4.5** Completing a lesson awards XP once and records a
  `lesson` activity event.

### 1.5 Quizzes & Challenges
- **FR-5.1** Lessons include multiple-choice quizzes rendered by the
  `Quiz` component.
- **FR-5.2** Passing a quiz awards XP once and records a `quiz`
  activity event.
- **FR-5.3** Selected lessons include a coding challenge
  (`ChallengeEditor`); solving it awards XP once and records a
  `challenge` activity event.
- **FR-5.4** Duplicate awards are prevented by tracking `passed_quizzes`
  and `solved_challenges` on the profile.

### 1.6 Progress Tracking & Gamification
- **FR-6.1** Each user has an XP total, incremented on every reward.
- **FR-6.2** XP maps to a rank: novice → apprentice → engineer →
  expert → master (`getLevel`).
- **FR-6.3** Completed lessons, passed quizzes, and solved challenges
  are stored on the profile.
- **FR-6.4** Every reward inserts an `activity_events` row with `kind`,
  optional `slug`, and XP delta.
- **FR-6.5** A student dashboard summarizes XP, rank, lessons completed,
  and next recommended lesson.
- **FR-6.6** Toast notifications confirm each reward.

### 1.7 Admin Dashboard
- **FR-7.1** Route `/admin` is gated to users with the `admin` role
  (`AuthGuard adminOnly`); non-admins are redirected to `/dashboard`.
- **FR-7.2** The dashboard shows real-time stats: total users, active
  this week, total XP earned, average XP per user, total lessons
  completed, quizzes passed, assessments taken, and published lessons.
- **FR-7.3** A chart shows the **most-completed lessons** across all
  students (real counts, not synthetic).
- **FR-7.4** **User management (read-only):** searchable and filterable
  table of registered users, with filters by specialization and placement
  level, sorting by name / XP / lessons / last-active, and CSV export of
  the filtered set.
- **FR-7.5** **Activity log:** most recent activity events (up to 200)
  with filter by kind (lesson / quiz / challenge / assessment) and a
  join to the user's display name.
- **FR-7.6** **Content overview:** algorithm catalog grouped by category
  with per-item completion count, difficulty, and published/draft badge.

### 1.8 Mastery Learning
- **FR-8.1** Placement decides where the learner starts; advanced learners
  receive automatic completion credit for foundational lessons.
- **FR-8.2** Rewards fire only once per lesson / quiz / challenge; the
  dashboard uses these sets to compute progress and unlocks.
- **FR-8.3** The recommended starting lesson is stored on the profile
  and surfaced on the dashboard.

### 1.9 Internationalization (English / Arabic)
- **FR-9.1** The app can be switched between English and Arabic from any
  screen via the language toggle.
- **FR-9.2** Chrome strings (nav, buttons, labels, toasts, validation) are
  managed via `i18next` (`useTranslation`).
- **FR-9.3** Content strings (lesson text, quiz questions, admin labels)
  are translated via a dictionary in `src/lib/i18n.ts` (`tr` / `useTr`).
- **FR-9.4** Selecting Arabic sets the document `dir="rtl"` and `lang="ar"`;
  English uses `ltr` / `en`. The layout uses logical spacing
  (`ms-`, `me-`, `start`, `end`) to mirror correctly.
- **FR-9.5** The proper name "AlgoNova" is preserved in both languages.

### 1.10 Theming
- **FR-10.1** Users can toggle a light / dark theme; the choice persists
  across sessions.
- **FR-10.2** Theme is applied at the `<html>` element via a `dark` class.

### 1.11 Navigation & Routing
- **FR-11.1** Public entry point is `/welcome`.
- **FR-11.2** Authenticated students land on `/dashboard`.
- **FR-11.3** Admins land on `/admin`; students cannot access it.
- **FR-11.4** Non-onboarded students are forced to `/onboarding`.
- **FR-11.5** Deep links to `/algorithms/$slug` render the requested lesson.

---

## 2. Non-Functional Requirements

### 2.1 Security
- **NFR-1.1** Passwords are handled exclusively by the managed auth
  provider (Lovable Cloud / Supabase Auth); no password is stored in
  application code.
- **NFR-1.2** Row-Level Security is enabled on every user-data table
  (`profiles`, `user_roles`, `activity_events`, `placement_assessments`).
- **NFR-1.3** Roles are stored in a dedicated `user_roles` table (never on
  `profiles`) and checked through a `SECURITY DEFINER` function
  (`has_role`) to prevent privilege escalation.
- **NFR-1.4** Admin-only surfaces are gated both client-side (`AuthGuard`)
  and via RLS policies that allow admins to read other users' rows.
- **NFR-1.5** Users can only insert / update rows scoped to their own
  `auth.uid()`; deletes are denied.
- **NFR-1.6** Service-role credentials are never exposed to the browser.

### 2.2 Performance
- **NFR-2.1** Bundling is handled by Vite with route-level code splitting
  via TanStack Router file routes.
- **NFR-2.2** The admin dashboard fetches profiles and activity in
  parallel and caps the activity feed at 200 rows to keep initial load
  fast.
- **NFR-2.3** Filtering, sorting, and aggregations run client-side over
  already-fetched data (no per-keystroke round-trips).
- **NFR-2.4** Static assets and images (welcome illustration, icons) use
  transparent PNGs sized for the layout.

### 2.3 Usability & Accessibility
- **NFR-3.1** UI follows a consistent AlgoNova design system built on
  shadcn/ui with semantic color tokens (no hard-coded colors), so light
  and dark themes stay coherent.
- **NFR-3.2** Interactive controls (buttons, inputs, toggles) come from
  the shadcn primitives with focus states and ARIA labels.
- **NFR-3.3** Language and theme toggles are reachable from every
  authenticated screen.
- **NFR-3.4** Toasts (Sonner) confirm state changes without blocking
  interaction.
- **NFR-3.5** Loading and empty states are explicit (spinners,
  "No results." messages) rather than blank screens.

### 2.4 Responsive Design
- **NFR-4.1** Layouts use Tailwind's responsive utilities (`sm`, `md`,
  `lg`) to reflow from single-column mobile to multi-column desktop.
- **NFR-4.2** The app shell includes a **mobile bottom navigation bar**
  for students and a top nav for desktop; admins get a top-only nav.
- **NFR-4.3** Tables in the admin dashboard scroll horizontally on narrow
  viewports to preserve column integrity.

### 2.5 Internationalization Quality
- **NFR-5.1** Both languages ship as first-class experiences; Arabic is
  fully RTL with mirrored spacing utilities.
- **NFR-5.2** New user-visible strings must have an Arabic translation
  added to the `CONTENT_AR` dictionary at the same time.

### 2.6 Maintainability
- **NFR-6.1** The codebase is TypeScript with `strict: true`; unresolved
  imports fail the build.
- **NFR-6.2** Feature modules are grouped (`src/routes`, `src/components`,
  `src/lib/lessons`, `src/lib/algorithms.ts`, `src/lib/i18n.ts`,
  `src/lib/store.ts`) with clear separation between routes, presentation,
  data, and state.
- **NFR-6.3** State is centralized in a Zustand store (`useAppStore`)
  with a single source of truth for user, progress, language, and theme.
- **NFR-6.4** Database schema changes go through versioned migrations.

### 2.7 Reliability & Data Integrity
- **NFR-7.1** Reward mutations check the current progress arrays before
  writing to prevent double XP.
- **NFR-7.2** Auth hydration failures surface as user-visible toasts
  rather than silent breakage.
- **NFR-7.3** Guest state is never written to the database, preventing
  data pollution.

### 2.8 Portability & Deployment
- **NFR-8.1** The frontend is a TanStack Start / Vite app deployable to
  any edge-compatible host.
- **NFR-8.2** Backend concerns (auth, database, RLS) are provided by
  Lovable Cloud (Supabase); no self-hosted infrastructure is required.
