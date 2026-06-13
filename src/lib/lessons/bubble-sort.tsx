import { BubbleSortViz } from "@/components/viz/BubbleSortViz";
import type { LessonContent } from "@/components/LessonShell";

export const bubbleSortContent: LessonContent = {
  explanation: {
    en: "Bubble Sort is the gentlest introduction to sorting. Walk through the list and swap any two adjacent items in the wrong order. After one full pass the largest item has 'bubbled' to the end. Repeat on the remaining unsorted portion. It's simple, intuitive, and O(n²) — too slow for big inputs but invaluable for understanding how sorting works.",
    ar: "ترتيب الفقاعة هو أبسط مدخل إلى الترتيب. تمشي عبر القائمة وتبدّل أي عنصرين متجاورين في ترتيب خاطئ. بعد كل تمريرة كاملة يصعد أكبر عنصر إلى النهاية. كرّر العملية على الجزء غير المرتّب المتبقّي. تعقيده O(n²).",
  },
  keyPoints: [
    { en: "Worst & average time: O(n²).", ar: "أسوأ ومتوسط الزمن: O(n²)." },
    { en: "Best time with early exit: O(n).", ar: "أفضل زمن مع الخروج المبكر: O(n)." },
    { en: "Space: O(1) — sorts in place.", ar: "المكان: O(1) — يرتّب في المكان." },
    { en: "Stable: equal elements keep their order.", ar: "مستقر: العناصر المتساوية تحافظ على ترتيبها." },
  ],
  visual: <BubbleSortViz />,
  code: [
    { lang: "Python", body: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped: break\n    return arr" },
    { lang: "JavaScript", body: "function bubbleSort(arr) {\n  const n = arr.length;\n  for (let i = 0; i < n; i++) {\n    let swapped = false;\n    for (let j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n  return arr;\n}" },
  ],
  quizXp: 30,
  quiz: [
    { q: "What is the worst-case time complexity of Bubble Sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], correct: 2 },
    { q: "After the first complete pass, where is the largest element guaranteed to be?", options: ["At the start", "At the end", "In the middle", "Unknown"], correct: 1 },
    { q: "What is the space complexity of Bubble Sort?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2 },
    { q: "Bubble Sort is stable — what does that mean?", options: ["It never crashes", "Equal elements keep their relative order", "It uses constant memory", "It always runs in O(n)"], correct: 1 },
    { q: "Best-case complexity with early-exit on a sorted array?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], correct: 2 },
  ],
};
