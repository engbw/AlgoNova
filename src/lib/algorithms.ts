export type Difficulty = "easy" | "medium" | "hard";
export type Category = "foundations" | "data-structures" | "sorting" | "searching" | "graph" | "ai" | "security" | "game";

export interface Algorithm {
  slug: string;
  name: { en: string; ar: string };
  category: Category;
  specialization: "all" | "se" | "ai" | "cs" | "gd";
  difficulty: Difficulty;
  xp: number;
  summary: { en: string; ar: string };
  hasFullPage?: boolean;
}

export const ALGORITHMS: Algorithm[] = [
  // Foundations
  { slug: "logic-basics", name: { en: "Logic Basics", ar: "أساسيات المنطق" }, category: "foundations", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Boolean logic, truth tables, and conditional reasoning.", ar: "المنطق البولياني وجداول الحقيقة." } },
  { slug: "programming-basics", name: { en: "Programming Basics", ar: "أساسيات البرمجة" }, category: "foundations", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Variables, loops, conditions, and pseudocode.", ar: "المتغيرات والحلقات والشروط." } },
  { slug: "recursion", name: { en: "Recursion Basics", ar: "أساسيات الاستدعاء الذاتي" }, category: "foundations", specialization: "all", difficulty: "medium", xp: 60, summary: { en: "Functions that solve a problem by calling themselves.", ar: "الدوال التي تستدعي نفسها." } },
  { slug: "big-o", name: { en: "Complexity & Big O", ar: "التعقيد والـ Big O" }, category: "foundations", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Measuring algorithm growth in time and space.", ar: "قياس نمو الخوارزميات زمنيًا ومكانيًا." } },

  // Data Structures
  { slug: "arrays", name: { en: "Arrays", ar: "المصفوفات" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Contiguous indexed collections.", ar: "مجموعات متجاورة مفهرسة." } },
  { slug: "stack", name: { en: "Stack", ar: "المكدّس" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "LIFO structure for function calls and undo history.", ar: "بنية LIFO لاستدعاء الدوال." } },
  { slug: "queue", name: { en: "Queue", ar: "الطابور" }, category: "data-structures", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "FIFO structure for scheduling and buffering.", ar: "بنية FIFO للجدولة." } },
  { slug: "linked-list", name: { en: "Linked List", ar: "القائمة المتّصلة" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 60, summary: { en: "Nodes linked by pointers — dynamic size, fast inserts.", ar: "عقد مرتبطة بمؤشّرات." } },
  { slug: "binary-tree", name: { en: "Binary Tree", ar: "الشجرة الثنائية" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Hierarchical nodes with up to two children.", ar: "عقد هرمية بطفلين كحدّ أقصى." } },
  { slug: "hash-table", name: { en: "Hash Table", ar: "جدول التجزئة" }, category: "data-structures", specialization: "all", difficulty: "medium", xp: 70, summary: { en: "Key→value lookup in (near) constant time.", ar: "بحث بمفتاح في زمن ثابت تقريبًا." } },

  // Searching & Sorting
  { slug: "linear-search", name: { en: "Linear Search", ar: "البحث الخطي" }, category: "searching", specialization: "all", difficulty: "easy", xp: 50, summary: { en: "Scan an array element by element.", ar: "فحص عنصر بعنصر." } },
  { slug: "binary-search", name: { en: "Binary Search", ar: "البحث الثنائي" }, category: "searching", specialization: "all", difficulty: "medium", xp: 80, summary: { en: "Halve the range each step on sorted data.", ar: "تنصيف المجال في كل خطوة." } },
  { slug: "bubble-sort", name: { en: "Bubble Sort", ar: "ترتيب الفقاعة" }, category: "sorting", specialization: "all", difficulty: "easy", xp: 60, summary: { en: "Repeatedly swap adjacent out-of-order pairs.", ar: "تبديل الأزواج المتجاورة المتكرر." }, hasFullPage: true },
  { slug: "quick-sort", name: { en: "Quick Sort", ar: "الترتيب السريع" }, category: "sorting", specialization: "all", difficulty: "hard", xp: 100, summary: { en: "Divide-and-conquer with a pivot partition.", ar: "تقسيم وقهر باستخدام محور." } },
  { slug: "merge-sort", name: { en: "Merge Sort", ar: "ترتيب الدمج" }, category: "sorting", specialization: "all", difficulty: "medium", xp: 90, summary: { en: "Split, sort halves, then merge.", ar: "تقسيم، ترتيب، ثم دمج." } },
  { slug: "bfs", name: { en: "Breadth-First Search", ar: "بحث عرضي أولاً" }, category: "graph", specialization: "all", difficulty: "medium", xp: 90, summary: { en: "Explore neighbors level by level using a queue.", ar: "استكشاف الجيران مستوى بمستوى." } },
  { slug: "dfs", name: { en: "Depth-First Search", ar: "بحث عمقي أولاً" }, category: "graph", specialization: "all", difficulty: "medium", xp: 90, summary: { en: "Go deep along each path using recursion or a stack.", ar: "التعمّق في كل مسار." } },

  // Specializations
  { slug: "dijkstra", name: { en: "Dijkstra's Algorithm", ar: "خوارزمية ديكسترا" }, category: "graph", specialization: "se", difficulty: "hard", xp: 120, summary: { en: "Shortest paths from a source on weighted graphs.", ar: "أقصر المسارات من مصدر." } },
  { slug: "a-star", name: { en: "A* Search", ar: "بحث A*" }, category: "graph", specialization: "gd", difficulty: "hard", xp: 130, summary: { en: "Heuristic pathfinding — the workhorse of game AI.", ar: "بحث استدلالي لإيجاد المسار." } },
  { slug: "k-means", name: { en: "K-Means Clustering", ar: "تجميع K-Means" }, category: "ai", specialization: "ai", difficulty: "medium", xp: 100, summary: { en: "Group points around K centroids.", ar: "تجميع النقاط حول K مراكز." } },
  { slug: "sha-256", name: { en: "SHA-256 Hashing", ar: "تجزئة SHA-256" }, category: "security", specialization: "cs", difficulty: "hard", xp: 110, summary: { en: "One-way cryptographic digest.", ar: "ملخّص تشفيري بطريقة واحدة." } },
];

export function findAlgorithm(slug: string) {
  return ALGORITHMS.find((a) => a.slug === slug);
}
