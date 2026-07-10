
# Demo-Ready Simplification Plan (v2)

Goal: make AlgoNova reliable for a university demo. Strip auth complexity, fix XP farming, gate lessons by progress, expand fully-built lessons, and filter content by specialization (admins see everything).

## 1. Authentication overhaul (username + password)

- Disable email confirmation, leaked-password check, and Google OAuth in backend config.
- Remove "Continue with Google" button from `welcome.tsx`.
- Replace email field with **Username** on Login + Register. Internally map `username` → `username@algonova.local` so Lovable Cloud auth keeps working; the user never sees an email field.
- Store: `signIn(username, password)`, `signUp(username, password)`. Remove `signInGoogle`.
- No Forgot Password (none exists today; intentionally out of scope).

## 2. XP / Progression bug fixes (no more farming)

- `markLessonComplete(slug, xp)` / `markQuizPassed(slug, xp)` / `markChallengeSolved(slug, xp)` become the **single source of truth**: they check `includes(slug)` first; if already present they return silently. XP is awarded **atomically inside the same call**, only on the first success.
- Remove all standalone `addXP(...)` calls from lesson components.
- Lesson page "Mark complete" button:
  - Not completed → primary button **"Complete lesson (+XP)"**.
  - Already completed → disabled green pill **"✓ Lesson completed"**.
- Quiz: only awards XP the first time the user gets a perfect score on that slug.
- Dashboard stats already derive from store arrays → they update automatically once writes are correct.

## 3. Specialization filtering (admins see all)

- `algorithms.index.tsx` filters `ALGORITHMS`:
  - Student → items where `specialization === "all"` OR matches `user.specialization`.
  - **Admin → sees every lesson, with a small "spec" badge per card** so they can demo every track.
  - Guest → same view as student default (SE).
- Continue Learning on the dashboard picks the first non-completed lesson **in the student's track**; for admins it points to the first incomplete SE lesson by default.
- Lesson route (`/algorithms/$slug`): if a student opens a lesson outside their spec, show a friendly "Not in your specialization" panel with a back link. Admins bypass this gate.

## 4. Lesson locking / prerequisites

- Add `order: number` per algorithm (per track). Track order = `"all"` foundations first, then the spec's lessons in `order`.
- A lesson is **locked** unless the previous lesson in the track is in `completedLessons` (first lesson is always unlocked).
- Index page: locked cards get a lock icon, muted styling, and a tooltip "Complete *{previous}* to unlock". Click is disabled.
- Lesson page: if locked, render a "Locked" panel instead of the content.
- **Admins ignore locks** so they can demo any lesson.

## 5. Fully built lessons (5 total, not just Bubble Sort)

Each gets: learning content (EN + AR), pseudocode/code where relevant, a 5-question `Quiz`, a single completion button that awards XP exactly once.

Five lessons promoted to `hasFullPage: true` and authored in `algorithms.$slug.tsx`:

1. **Logic Basics** — boolean operators, truth tables, conditional reasoning. Visual: interactive truth-table toggles.
2. **Programming Basics** — variables, loops, conditions, pseudocode walkthrough. Visual: animated loop trace.
3. **Arrays** — indexing, push/pop, traversal, complexity. Visual: clickable array cells with index labels.
4. **Binary Search** — sorted-array halving. Visual: animated lo/hi/mid pointers (similar style to existing `BubbleSortViz`).
5. **Bubble Sort** — already built; only adapt the completion button to the new XP-once flow.

Implementation approach: a shared `LessonShell` component renders the standard sections (Explanation → optional Viz → Code (when applicable) → Quiz → Completion). Each lesson's specific content lives in a small per-slug content module. Avoids 5 giant route components.

Remaining algorithms keep the existing "Coming soon" panel and stay locked behind the prereq order.

## 6. Curriculum: SE primary, others curated

Extend `src/lib/algorithms.ts` with `order` and a few new entries so each track is coherent:

- **SE (primary, ~14)**: logic-basics → programming-basics → recursion → big-o → arrays → stack → queue → linked-list → hash-table → binary-tree → linear-search → binary-search → bubble-sort → merge-sort → quick-sort → bfs → dfs → dijkstra.
- **AI (curated, 5)**: foundations → arrays → k-means → **knn (new)** → **gradient-descent (new)**.
- **Cyber Security (curated, 5)**: foundations → hash-table → sha-256 → **caesar-cipher (new)** → **rsa-basics (new)**.
- **Game Dev (curated, 5)**: foundations → arrays → bfs → a-star → **collision-detection (new)**.

## 7. Persistence verification

After implementation: in the preview, create user `demo1` / `demo1234`, complete Logic Basics + Bubble Sort, log out, log back in, and confirm XP + completed lessons persist with no error toast.

## Technical details

**Backend tool calls**
- `supabase--configure_auth` → `auto_confirm_email: true`, `password_hibp_enabled: false`, `disable_signup: false`, `external_anonymous_users_enabled: false`.
- `supabase--configure_social_auth` → `providers: []`, `disable_providers: ["google"]`.

**Files to change / add**
- `src/lib/store.ts` — username auth, atomic XP-on-completion, remove Google.
- `src/routes/welcome.tsx` — username field, no Google button.
- `src/lib/algorithms.ts` — add `order`, new lessons, helpers `getTrackForSpecialization(spec)`, `isLessonLocked(slug, completed, spec, role)`, `isLessonInSpec(algo, user)`.
- `src/lib/lessons/` (new) — content modules: `logic-basics.tsx`, `programming-basics.tsx`, `arrays.tsx`, `binary-search.tsx`, `bubble-sort.tsx`.
- `src/components/LessonShell.tsx` (new) — shared layout + completion button + quiz wiring.
- `src/routes/algorithms.$slug.tsx` — spec/lock gate, render `LessonShell` for full lessons, "coming soon" for the rest.
- `src/routes/algorithms.index.tsx` — spec filter, lock UI, admin-sees-all badge.
- `src/routes/dashboard.tsx` — Continue Learning picks first unlocked-incomplete lesson in track.
- Delete unused `src/integrations/lovable/index.ts` Google call site (or just stop importing).

**Out of scope (intentionally unfinished)**
- Forgot password, profile editing, admin CRUD, real weekly-activity analytics, leaderboard.

On approval I'll implement in one batch and verify the demo flow.
