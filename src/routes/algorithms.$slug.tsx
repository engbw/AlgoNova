import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { AppShell } from "@/components/AppShell";
import { AuthGuard } from "@/components/AuthGuard";
import { findAlgorithm, isLessonInSpec, lockedBy } from "@/lib/algorithms";
import { useAppStore } from "@/lib/store";
import { useTr } from "@/lib/i18n";
import { LessonShell, LockedLesson, OutOfSpecLesson, ComingSoonLesson, type LessonContent } from "@/components/LessonShell";
import { logicBasicsContent } from "@/lib/lessons/logic-basics";
import { programmingBasicsContent } from "@/lib/lessons/programming-basics";
import { arraysContent } from "@/lib/lessons/arrays";
import { binarySearchContent } from "@/lib/lessons/binary-search";
import { bubbleSortContent } from "@/lib/lessons/bubble-sort";
import { recursionContent } from "@/lib/lessons/recursion";
import { linearSearchContent } from "@/lib/lessons/linear-search";
import { bigOContent } from "@/lib/lessons/big-o";
import { stackContent } from "@/lib/lessons/stack";
import { queueContent } from "@/lib/lessons/queue";
import { linkedListContent } from "@/lib/lessons/linked-list";
import { hashTableContent } from "@/lib/lessons/hash-table";
import { binaryTreeContent } from "@/lib/lessons/binary-tree";
import { mergeSortContent } from "@/lib/lessons/merge-sort";
import { quickSortContent } from "@/lib/lessons/quick-sort";
import { bfsContent } from "@/lib/lessons/bfs";
import { dfsContent } from "@/lib/lessons/dfs";
import { dijkstraContent } from "@/lib/lessons/dijkstra";
import { kMeansContent } from "@/lib/lessons/k-means";
import { knnContent } from "@/lib/lessons/knn";
import { gradientDescentContent } from "@/lib/lessons/gradient-descent";
import { caesarCipherContent } from "@/lib/lessons/caesar-cipher";
import { sha256Content } from "@/lib/lessons/sha-256";
import { rsaBasicsContent } from "@/lib/lessons/rsa-basics";
import { aStarContent } from "@/lib/lessons/a-star";
import { collisionDetectionContent } from "@/lib/lessons/collision-detection";

const LESSONS: Record<string, LessonContent> = {
  "logic-basics": logicBasicsContent,
  "programming-basics": programmingBasicsContent,
  "recursion": recursionContent,
  "big-o": bigOContent,
  "arrays": arraysContent,
  "stack": stackContent,
  "queue": queueContent,
  "linked-list": linkedListContent,
  "hash-table": hashTableContent,
  "binary-tree": binaryTreeContent,
  "linear-search": linearSearchContent,
  "binary-search": binarySearchContent,
  "bubble-sort": bubbleSortContent,
  "merge-sort": mergeSortContent,
  "quick-sort": quickSortContent,
  "bfs": bfsContent,
  "dfs": dfsContent,
  "dijkstra": dijkstraContent,
  "k-means": kMeansContent,
  "knn": knnContent,
  "gradient-descent": gradientDescentContent,
  "caesar-cipher": caesarCipherContent,
  "sha-256": sha256Content,
  "rsa-basics": rsaBasicsContent,
  "a-star": aStarContent,
  "collision-detection": collisionDetectionContent,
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
  const { i18n } = useTranslation();
  const tr = useTr();
  const lang = i18n.language as "en" | "ar";

  if (!algo) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">{tr("Algorithm not found")}</h2>
        <Link to="/algorithms" className="mt-4 inline-block text-primary">{tr("Back to algorithms")}</Link>
      </div>
    );
  }

  const isAdmin = user?.role === "admin";
  const isGuest = user?.role === "guest";
  const bypass = isAdmin || isGuest;
  const spec = user?.specialization;

  if (!bypass && !isLessonInSpec(algo, spec)) {
    return <OutOfSpecLesson algo={algo} />;
  }

  if (!bypass) {
    const blocker = lockedBy(slug, spec, completed, passed);
    if (blocker) {
      const prev = findAlgorithm(blocker);
      return <LockedLesson algo={algo} prerequisiteSlug={blocker} prerequisiteName={prev?.name[lang] ?? blocker} />;
    }
  }

  const content = LESSONS[slug];
  if (content) return <LessonShell algo={algo} content={content} />;
  return <ComingSoonLesson algo={algo} />;
}
