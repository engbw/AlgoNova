export type Difficulty = "easy" | "medium" | "hard";
export type Category = "foundations" | "data-structures" | "sorting" | "searching" | "graph" | "ai" | "security" | "game";
export type Spec = "all" | "se" | "ai" | "cs" | "gd";

export interface Algorithm {
  slug: string;
  name: { en: string; ar: string };
  category: Category;
  specialization: Spec;
  difficulty: Difficulty;
  xp: number;
  summary: { en: string; ar: string };
  hasFullPage?: boolean;
}

export const ALGORITHMS: Algorithm[] = [
  // Foundations (shared)
  { slug: "logic-basics", name: { en: "Logic Basics", ar: "أساسيات المنطق" }, category: "foundations", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Boolean logic, truth tables, and conditional reasoning.", ar: "المنطق البولياني وجداول الحقيقة." }, hasFullPage: true },
  { slug: "programming-basics", name: { en: "Programming Basics", ar: "أساسيات البرمجة" }, category: "foundations", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Variables, loops, conditions, and pseudocode.", ar: "المتغيرات والحلقات والشروط." }, hasFullPage: true },
  { slug: "recursion", name: { en: "Recursion Basics", ar: "أساسيات الاستدعاء الذاتي" }, category: "foundations", specialization: "all", difficulty: "medium", xp: 60, summary: { en: "Functions that solve a problem by calling themselves.", ar: "الدوال التي تستدعي نفسها." }, hasFullPage: true },
  { slug: "big-o", name: { en: "Complexity & Big O", ar: "التعقيد والـ Big O" }, category: "foundations", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Measuring algorithm growth in time and space.", ar: "قياس نمو الخوارزميات زمنيًا ومكانيًا." }, hasFullPage: true },

  // Data Structures
  { slug: "arrays", name: { en: "Arrays", ar: "المصفوفات" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Contiguous indexed collections.", ar: "مجموعات متجاورة مفهرسة." }, hasFullPage: true },
  { slug: "stack", name: { en: "Stack", ar: "المكدّس" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "LIFO structure for function calls and undo history.", ar: "بنية LIFO لاستدعاء الدوال." }, hasFullPage: true },
  { slug: "queue", name: { en: "Queue", ar: "الطابور" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "FIFO structure for scheduling and buffering.", ar: "بنية FIFO للجدولة." }, hasFullPage: true },
  { slug: "linked-list", name: { en: "Linked List", ar: "القائمة المتّصلة" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 60, summary: { en: "Nodes linked by pointers — dynamic size, fast inserts.", ar: "عقد مرتبطة بمؤشّرات." }, hasFullPage: true },
  { slug: "hash-table", name: { en: "Hash Table", ar: "جدول التجزئة" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Key→value lookup in (near) constant time.", ar: "بحث بمفتاح في زمن ثابت تقريبًا." }, hasFullPage: true },
  { slug: "binary-tree", name: { en: "Binary Tree", ar: "الشجرة الثنائية" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Hierarchical nodes with up to two children.", ar: "عقد هرمية بطفلين كحدّ أقصى." }, hasFullPage: true },

  // Searching & Sorting
  { slug: "linear-search", name: { en: "Linear Search", ar: "البحث الخطي" }, category: "searching", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Scan an array element by element.", ar: "فحص عنصر بعنصر." }, hasFullPage: true },
  { slug: "binary-search", name: { en: "Binary Search", ar: "البحث الثنائي" }, category: "searching", specialization: "all", difficulty: "medium", xp: 80, summary: { en: "Halve the range each step on sorted data.", ar: "تنصيف المجال في كل خطوة." }, hasFullPage: true },
  { slug: "bubble-sort", name: { en: "Bubble Sort", ar: "ترتيب الفقاعة" }, category: "sorting", specialization: "se", difficulty: "easy", xp: 60, summary: { en: "Repeatedly swap adjacent out-of-order pairs.", ar: "تبديل الأزواج المتجاورة المتكرر." }, hasFullPage: true },
  { slug: "merge-sort", name: { en: "Merge Sort", ar: "ترتيب الدمج" }, category: "sorting", specialization: "se", difficulty: "medium", xp: 90, summary: { en: "Split, sort halves, then merge.", ar: "تقسيم، ترتيب، ثم دمج." }, hasFullPage: true },
  { slug: "quick-sort", name: { en: "Quick Sort", ar: "الترتيب السريع" }, category: "sorting", specialization: "se", difficulty: "hard", xp: 100, summary: { en: "Divide-and-conquer with a pivot partition.", ar: "تقسيم وقهر باستخدام محور." }, hasFullPage: true },
  { slug: "bfs", name: { en: "Breadth-First Search", ar: "بحث عرضي أولاً" }, category: "graph", specialization: "all", difficulty: "medium", xp: 90, summary: { en: "Explore neighbors level by level using a queue.", ar: "استكشاف الجيران مستوى بمستوى." }, hasFullPage: true },
  { slug: "dfs", name: { en: "Depth-First Search", ar: "بحث عمقي أولاً" }, category: "graph", specialization: "all", difficulty: "medium", xp: 90, summary: { en: "Go deep along each path using recursion or a stack.", ar: "التعمّق في كل مسار." }, hasFullPage: true },
  { slug: "dijkstra", name: { en: "Dijkstra's Algorithm", ar: "خوارزمية ديكسترا" }, category: "graph", specialization: "se", difficulty: "hard", xp: 120, summary: { en: "Shortest paths from a source on weighted graphs.", ar: "أقصر المسارات من مصدر." }, hasFullPage: true },

  // AI track
  { slug: "k-means", name: { en: "K-Means Clustering", ar: "تجميع K-Means" }, category: "ai", specialization: "ai", difficulty: "medium", xp: 100, summary: { en: "Group points around K centroids.", ar: "تجميع النقاط حول K مراكز." }, hasFullPage: true },
  { slug: "knn", name: { en: "K-Nearest Neighbors", ar: "أقرب الجيران K" }, category: "ai", specialization: "ai", difficulty: "medium", xp: 90, summary: { en: "Classify by majority vote of nearest neighbors.", ar: "تصنيف بأغلبية أقرب الجيران." }, hasFullPage: true },
  { slug: "gradient-descent", name: { en: "Gradient Descent", ar: "النزول الاشتقاقي" }, category: "ai", specialization: "ai", difficulty: "hard", xp: 110, summary: { en: "Iteratively minimize a loss function.", ar: "تقليل دالة الخسارة تدريجيًا." }, hasFullPage: true },

  // Cyber Security track
  { slug: "sha-256", name: { en: "SHA-256 Hashing", ar: "تجزئة SHA-256" }, category: "security", specialization: "cs", difficulty: "hard", xp: 110, summary: { en: "One-way cryptographic digest.", ar: "ملخّص تشفيري بطريقة واحدة." }, hasFullPage: true },
  { slug: "caesar-cipher", name: { en: "Caesar Cipher", ar: "شيفرة قيصر" }, category: "security", specialization: "cs", difficulty: "easy", xp: 60, summary: { en: "Classical letter-shift substitution cipher.", ar: "تشفير استبدالي بإزاحة الحروف." }, hasFullPage: true },
  { slug: "rsa-basics", name: { en: "RSA Basics", ar: "أساسيات RSA" }, category: "security", specialization: "cs", difficulty: "hard", xp: 120, summary: { en: "Public-key crypto from prime arithmetic.", ar: "تشفير المفتاح العام من حساب الأعداد الأولية." }, hasFullPage: true },

  // Game Dev track
  { slug: "a-star", name: { en: "A* Search", ar: "بحث A*" }, category: "graph", specialization: "gd", difficulty: "hard", xp: 130, summary: { en: "Heuristic pathfinding — the workhorse of game AI.", ar: "بحث استدلالي لإيجاد المسار." }, hasFullPage: true },
  { slug: "collision-detection", name: { en: "Collision Detection", ar: "كشف التصادم" }, category: "game", specialization: "gd", difficulty: "medium", xp: 80, summary: { en: "AABB and circle overlap tests for 2D games.", ar: "اختبارات تداخل المستطيلات والدوائر." }, hasFullPage: true },
];

// Ordered tracks per specialization (slugs in learning order)
const TRACKS: Record<Exclude<Spec, "all">, string[]> = {
  se: [
    "logic-basics", "programming-basics", "recursion", "big-o",
    "arrays", "stack", "queue", "linked-list", "hash-table", "binary-tree",
    "linear-search", "binary-search",
    "bubble-sort", "merge-sort", "quick-sort",
    "bfs", "dfs", "dijkstra",
  ],
  ai: [
    "logic-basics", "programming-basics", "recursion", "big-o",
    "arrays", "hash-table",
    "linear-search", "binary-search",
    "k-means", "knn", "gradient-descent",
  ],
  cs: [
    "logic-basics", "programming-basics", "recursion", "big-o",
    "arrays", "hash-table",
    "caesar-cipher", "sha-256", "rsa-basics",
  ],
  gd: [
    "logic-basics", "programming-basics", "recursion", "big-o",
    "arrays", "stack", "queue",
    "bfs", "dfs", "a-star",
    "collision-detection",
  ],
};

// Categories each spec is allowed to see in the catalog/dashboard.
export const SPEC_CATEGORIES: Record<Exclude<Spec, "all">, Category[]> = {
  se: ["foundations", "data-structures", "sorting", "searching", "graph"],
  ai: ["foundations", "data-structures", "searching", "ai"],
  cs: ["foundations", "data-structures", "security"],
  gd: ["foundations", "data-structures", "graph", "game"],
};

export function findAlgorithm(slug: string) {
  return ALGORITHMS.find((a) => a.slug === slug);
}

export function getTrack(spec: Spec | undefined): string[] {
  const s = spec && spec !== "all" ? spec : "se";
  return TRACKS[s];
}

export function getTrackAlgos(spec: Spec | undefined): Algorithm[] {
  return getTrack(spec).map((slug) => findAlgorithm(slug)!).filter(Boolean);
}

export function isLessonInSpec(algo: Algorithm, spec: Spec | undefined): boolean {
  return getTrack(spec).includes(algo.slug);
}

export function getSpecCategories(spec: Spec | undefined): Category[] {
  const s = spec && spec !== "all" ? spec : "se";
  return SPEC_CATEGORIES[s];
}

/**
 * Strict progression: a lesson is unlocked only when the previous lesson in the track
 * has BOTH been completed AND has its quiz passed (when the previous lesson has a full
 * interactive page — placeholder/coming-soon lessons cannot be completed at all and
 * therefore act as a hard stop in the track).
 * Returns the prerequisite slug if locked, or null if unlocked.
 */
export function lockedBy(
  slug: string,
  spec: Spec | undefined,
  completedLessons: string[],
  passedQuizzes: string[] = [],
): string | null {
  const track = getTrack(spec);
  const idx = track.indexOf(slug);
  if (idx <= 0) return null;
  const prev = track[idx - 1];
  const prevAlgo = findAlgorithm(prev);
  const lessonOk = completedLessons.includes(prev);
  // Quiz only required when the previous lesson is a real, completable lesson with a quiz.
  const quizOk = !prevAlgo?.hasFullPage || passedQuizzes.includes(prev);
  return lessonOk && quizOk ? null : prev;
}
