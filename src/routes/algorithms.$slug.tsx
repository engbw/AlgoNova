import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { findAlgorithm, isLessonInSpec, lockedBy } from "@/lib/algorithms";
import { useAppStore } from "@/lib/store";
import { LessonShell, LockedLesson, OutOfSpecLesson, ComingSoonLesson, type LessonContent } from "@/components/LessonShell";
import { logicBasicsContent } from "@/lib/lessons/logic-basics";
import { programmingBasicsContent } from "@/lib/lessons/programming-basics";
import { arraysContent } from "@/lib/lessons/arrays";
import { binarySearchContent } from "@/lib/lessons/binary-search";
import { bubbleSortContent } from "@/lib/lessons/bubble-sort";
import { recursionContent } from "@/lib/lessons/recursion";
import { linearSearchContent } from "@/lib/lessons/linear-search";

const LESSONS: Record<string, LessonContent> = {
  "logic-basics": logicBasicsContent,
  "programming-basics": programmingBasicsContent,
  "recursion": recursionContent,
  "arrays": arraysContent,
  "linear-search": linearSearchContent,
  "binary-search": binarySearchContent,
  "bubble-sort": bubbleSortContent,
};

export const Route = createFileRoute("/algorithms/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${params.slug} — AlgoNova` }] }),
  component: () => (
    <AuthGuard>
      <AppShell><AlgoPage /></AppShell>
    </AuthGuard>
  ),
});

function AlgoPage() {
  const { slug } = Route.useParams();
  const algo = findAlgorithm(slug);
  const user = useAppStore((s) => s.user);
  const completed = useAppStore((s) => s.completedLessons);
  const passed = useAppStore((s) => s.passedQuizzes);

  if (!algo) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Algorithm not found</h2>
        <Link to="/algorithms" className="mt-4 inline-block text-primary">Back to algorithms</Link>
      </div>
    );
  }

  const isAdmin = user?.role === "admin";
  const spec = user?.specialization;

  if (!isAdmin && !isLessonInSpec(algo, spec)) {
    return <OutOfSpecLesson algo={algo} />;
  }

  if (!isAdmin) {
    const blocker = lockedBy(slug, spec, completed, passed);
    if (blocker) {
      const prev = findAlgorithm(blocker);
      return <LockedLesson algo={algo} prerequisiteSlug={blocker} prerequisiteName={prev?.name.en ?? blocker} />;
    }
  }

  const content = LESSONS[slug];
  if (content) return <LessonShell algo={algo} content={content} />;
  return <ComingSoonLesson algo={algo} />;
}
