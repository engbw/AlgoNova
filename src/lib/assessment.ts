import type { Specialization } from "@/lib/store";
import { getTrack, findAlgorithm } from "@/lib/algorithms";

export interface AssessmentQuestion {
  q: string;
  options: string[];
  correct: number;
  /** Topic tag — used to compute strengths/weaknesses. */
  topic: string;
  /** Difficulty band — used to weight placement. */
  band: "foundations" | "core" | "advanced";
}

// ── Shared CS foundations (asked to every specialization) ───────────────────
const FOUNDATIONS: AssessmentQuestion[] = [
  { topic: "Logic", band: "foundations", q: "What is the result of `true AND false`?", options: ["true", "false", "null", "error"], correct: 1 },
  { topic: "Logic", band: "foundations", q: "Which operator means 'not equal' in most languages?", options: ["==", "!=", "<>", "~"], correct: 1 },
  { topic: "Programming", band: "foundations", q: "A `for` loop is mainly used to…", options: ["Make a decision", "Repeat code a number of times", "Define a variable", "Stop the program"], correct: 1 },
  { topic: "Programming", band: "foundations", q: "Which of these is a valid variable name in most languages?", options: ["2name", "user_age", "user age", "user-age"], correct: 1 },
  { topic: "Programming", band: "foundations", q: "What does `if (x > 0)` check?", options: ["Whether x is negative", "Whether x is positive", "Whether x equals 0", "Whether x is a string"], correct: 1 },
  { topic: "Arrays", band: "core", q: "What is the index of the first element of an array in most languages?", options: ["-1", "0", "1", "depends"], correct: 1 },
  { topic: "Arrays", band: "core", q: "Accessing `arr[5]` on an array of length 3 typically…", options: ["Returns 0", "Returns the last element", "Throws / returns undefined", "Resizes the array"], correct: 2 },
  { topic: "Big O", band: "core", q: "Which complexity is fastest for large n?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], correct: 3 },
  { topic: "Big O", band: "core", q: "Binary search on a sorted array runs in…", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 1 },
  { topic: "Recursion", band: "core", q: "Every recursive function must have…", options: ["A loop", "A base case", "A class", "A global variable"], correct: 1 },
  { topic: "Data Structures", band: "core", q: "A stack follows which order?", options: ["FIFO", "LIFO", "Random", "Sorted"], correct: 1 },
  { topic: "Data Structures", band: "core", q: "A queue follows which order?", options: ["FIFO", "LIFO", "Random", "Sorted"], correct: 0 },
  { topic: "Data Structures", band: "advanced", q: "Average lookup time of a hash table is…", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correct: 0 },
  { topic: "Algorithms", band: "advanced", q: "Bubble sort's worst-case time is…", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 2 },
];

// ── Per-spec advanced questions ─────────────────────────────────────────────
const SE_EXTRA: AssessmentQuestion[] = [
  { topic: "Graphs", band: "advanced", q: "BFS typically uses which data structure?", options: ["Stack", "Queue", "Heap", "Tree"], correct: 1 },
  { topic: "Graphs", band: "advanced", q: "DFS is naturally implemented with…", options: ["Queue", "Stack or recursion", "Hash map", "Array only"], correct: 1 },
  { topic: "Algorithms", band: "advanced", q: "Merge sort's time complexity is…", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 1 },
  { topic: "Algorithms", band: "advanced", q: "Dijkstra's algorithm finds…", options: ["Cycles", "Shortest paths from a source", "Strongly connected components", "Topological order"], correct: 1 },
  { topic: "Data Structures", band: "advanced", q: "A binary search tree allows search in average…", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 1 },
  { topic: "Algorithms", band: "advanced", q: "Quick sort's average complexity is…", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 1 },
];

const AI_EXTRA: AssessmentQuestion[] = [
  { topic: "AI", band: "advanced", q: "K-means clustering groups data based on…", options: ["Labels", "Distance to centroids", "Random selection", "Time of arrival"], correct: 1 },
  { topic: "AI", band: "advanced", q: "KNN is a…", options: ["Clustering algorithm", "Classification algorithm", "Sorting algorithm", "Graph algorithm"], correct: 1 },
  { topic: "AI", band: "advanced", q: "Gradient descent minimizes…", options: ["The dataset", "A loss function", "Memory usage", "The learning rate"], correct: 1 },
  { topic: "AI", band: "advanced", q: "Which is supervised learning?", options: ["K-means", "KNN classification", "PCA", "DBSCAN"], correct: 1 },
  { topic: "AI", band: "advanced", q: "A high learning rate in gradient descent often causes…", options: ["Faster guaranteed convergence", "Overshooting / divergence", "Better accuracy always", "Nothing"], correct: 1 },
  { topic: "AI", band: "advanced", q: "Feature scaling helps which algorithm most?", options: ["Decision trees", "KNN / gradient methods", "Bubble sort", "BFS"], correct: 1 },
];

const CS_EXTRA: AssessmentQuestion[] = [
  { topic: "Security", band: "advanced", q: "A Caesar cipher works by…", options: ["Hashing", "Shifting letters", "Public-key crypto", "Reversing bytes"], correct: 1 },
  { topic: "Security", band: "advanced", q: "SHA-256 is a…", options: ["Symmetric cipher", "Hash function", "Public-key cipher", "Compression algorithm"], correct: 1 },
  { topic: "Security", band: "advanced", q: "RSA security relies on…", options: ["Difficulty of factoring large primes", "Letter frequency", "Hash collisions", "Random shuffling"], correct: 0 },
  { topic: "Security", band: "advanced", q: "A hash function should be…", options: ["Reversible", "One-way", "Slow only on encryption", "Random per call"], correct: 1 },
  { topic: "Security", band: "advanced", q: "Public-key crypto uses…", options: ["One shared key", "Two keys (public + private)", "No keys", "A password only"], correct: 1 },
  { topic: "Security", band: "advanced", q: "Which is a symmetric cipher?", options: ["RSA", "AES", "SHA-256", "ECC"], correct: 1 },
];

const GD_EXTRA: AssessmentQuestion[] = [
  { topic: "Graphs", band: "advanced", q: "Pathfinding in games most often uses…", options: ["Bubble sort", "A* search", "Hashing", "RSA"], correct: 1 },
  { topic: "Game", band: "advanced", q: "AABB collision means…", options: ["Axis-Aligned Bounding Box", "All-Angle Bounding Box", "Average Box Boundary", "Adaptive Boundary Box"], correct: 0 },
  { topic: "Graphs", band: "advanced", q: "BFS is suitable for…", options: ["Shortest path in unweighted grids", "Sorting items", "Hashing strings", "Encryption"], correct: 0 },
  { topic: "Game", band: "advanced", q: "Two circles overlap when…", options: ["Distance < sum of radii", "Distance > sum of radii", "Distance == 0 only", "Always"], correct: 0 },
  { topic: "Game", band: "advanced", q: "A* uses a heuristic that should be…", options: ["Overestimating", "Admissible (never overestimates)", "Random", "Negative"], correct: 1 },
  { topic: "Data Structures", band: "advanced", q: "An entity-component system primarily relies on…", options: ["Inheritance trees", "Composition of components", "Recursion only", "Global state"], correct: 1 },
];

const EXTRAS: Record<Specialization, AssessmentQuestion[]> = {
  se: SE_EXTRA, ai: AI_EXTRA, cs: CS_EXTRA, gd: GD_EXTRA,
};

export function buildAssessment(spec: Specialization): AssessmentQuestion[] {
  return [...FOUNDATIONS, ...EXTRAS[spec]];
}

export interface ScoredAssessment {
  score: number;
  total: number;
  percentage: number;
  placementLevel: "beginner" | "intermediate" | "advanced";
  recommendedStartLesson: string;
  strengths: string[];
  weaknesses: string[];
  grantedLessons: string[];
  answers: { question: string; correct: boolean; topic: string }[];
}

/**
 * Scoring rules per PRIORITY 1:
 *  <40%  → beginner, start from foundations.
 *  40–70% → intermediate, start from first post-foundations lesson.
 *  >70%   → advanced, mark foundations as mastered and recommend the first
 *           "algorithm" (sorting/searching/graph/ai/security/game) lesson.
 */
export function scoreAssessment(
  spec: Specialization,
  questions: AssessmentQuestion[],
  picks: (number | null)[],
): ScoredAssessment {
  const total = questions.length;
  let score = 0;
  const byTopic: Record<string, { right: number; total: number }> = {};
  const answers = questions.map((q, i) => {
    const ok = picks[i] === q.correct;
    if (ok) score += 1;
    const t = (byTopic[q.topic] ||= { right: 0, total: 0 });
    t.total += 1;
    if (ok) t.right += 1;
    return { question: q.q, correct: ok, topic: q.topic };
  });
  const percentage = Math.round((score / total) * 1000) / 10;

  const strengths = Object.entries(byTopic)
    .filter(([, v]) => v.total >= 2 && v.right / v.total >= 0.75)
    .map(([k]) => k);
  const weaknesses = Object.entries(byTopic)
    .filter(([, v]) => v.right / v.total < 0.5)
    .map(([k]) => k);

  const track = getTrack(spec);

  let placementLevel: "beginner" | "intermediate" | "advanced";
  let recommendedStartLesson: string;
  let grantedLessons: string[] = [];

  if (percentage < 40) {
    placementLevel = "beginner";
    recommendedStartLesson = track[0];
  } else if (percentage <= 70) {
    placementLevel = "intermediate";
    // First lesson AFTER the foundations block.
    const firstNonFoundation = track.find((s) => findAlgorithm(s)?.category !== "foundations") ?? track[0];
    recommendedStartLesson = firstNonFoundation;
  } else {
    placementLevel = "advanced";
    // Grant all foundations + data-structures as mastered.
    grantedLessons = track.filter((s) => {
      const cat = findAlgorithm(s)?.category;
      return cat === "foundations" || cat === "data-structures";
    });
    const firstAlgo = track.find((s) => {
      const cat = findAlgorithm(s)?.category;
      return cat && cat !== "foundations" && cat !== "data-structures";
    }) ?? track[0];
    recommendedStartLesson = firstAlgo;
  }

  return { score, total, percentage, placementLevel, recommendedStartLesson, strengths, weaknesses, grantedLessons, answers };
}
