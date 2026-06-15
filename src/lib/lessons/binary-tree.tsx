import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/viz/StepPlayer";
import type { LessonContent } from "@/components/LessonShell";

type Node = { v: number; l?: Node; r?: Node };
const TREE: Node = { v: 8, l: { v: 3, l: { v: 1 }, r: { v: 6, l: { v: 4 }, r: { v: 7 } } }, r: { v: 10, r: { v: 14, l: { v: 13 } } } };
type Order = "in" | "pre" | "post";

function traverse(n: Node | undefined, order: Order, out: number[]) {
  if (!n) return;
  if (order === "pre") out.push(n.v);
  traverse(n.l, order, out);
  if (order === "in") out.push(n.v);
  traverse(n.r, order, out);
  if (order === "post") out.push(n.v);
}

function steps(order: Order): number[][] {
  const full: number[] = [];
  traverse(TREE, order, full);
  const all: number[][] = [[]];
  for (let i = 1; i <= full.length; i++) all.push(full.slice(0, i));
  return all;
}

function TreeViz() {
  const [order, setOrder] = useState<Order>("in");
  const stepArr = useMemo(() => steps(order), [order]);
  const allNodes: { v: number; x: number; y: number }[] = [];
  const layout = (n: Node | undefined, x: number, y: number, spread: number) => {
    if (!n) return;
    allNodes.push({ v: n.v, x, y });
    layout(n.l, x - spread, y + 60, spread / 1.8);
    layout(n.r, x + spread, y + 60, spread / 1.8);
  };
  layout(TREE, 200, 30, 90);

  return (
    <div className="space-y-3">
      <div className="flex gap-2 justify-center">
        {(["in", "pre", "post"] as Order[]).map((o) => (
          <button key={o} onClick={() => setOrder(o)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold border ${order === o ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>{o}-order</button>
        ))}
      </div>
      <StepPlayer
        steps={stepArr}
        render={(visited) => (
          <div className="relative h-72 mx-auto" style={{ maxWidth: 400 }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 280">
              {allNodes.map((n, i) => {
                const node = allNodes[i];
                const left = allNodes.find((c) => c.y === node.y + 60 && c.x < node.x);
                const right = allNodes.find((c) => c.y === node.y + 60 && c.x > node.x);
                return (
                  <g key={i}>
                    {left && <line x1={node.x} y1={node.y} x2={left.x} y2={left.y} className="stroke-muted-foreground/40" strokeWidth={1.5} />}
                    {right && <line x1={node.x} y1={node.y} x2={right.x} y2={right.y} className="stroke-muted-foreground/40" strokeWidth={1.5} />}
                  </g>
                );
              })}
              {allNodes.map((n, i) => {
                const isVisited = visited.includes(n.v);
                return (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={18} className={isVisited ? "fill-emerald-500" : "fill-card stroke-border"} strokeWidth={2} />
                    <text x={n.x} y={n.y + 5} textAnchor="middle" className={`text-xs font-bold font-mono ${isVisited ? "fill-white" : "fill-foreground"}`}>{n.v}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}
        caption={(visited) => <span>Visited: <span className="font-mono font-bold text-primary">[{visited.join(", ")}]</span></span>}
      />
    </div>
  );
}

export const binaryTreeContent: LessonContent = {
  explanation: {
    en: "A Binary Tree is a hierarchical structure where each node has at most two children: a left child and a right child. The topmost node is the root; nodes with no children are leaves.\n\nA Binary Search Tree (BST) is a special binary tree where every left descendant is smaller than the node and every right descendant is larger. That ordering enables O(log n) search, insert, and delete on a balanced tree (worst case O(n) when the tree degenerates into a linked list).\n\nTraversals: in-order (left, root, right) visits values in sorted order on a BST; pre-order (root, left, right) and post-order (left, right, root) are useful for copying and deleting trees.",
    ar: "الشجرة الثنائية بنية هرمية، لكل عقدة طفلان على الأكثر. شجرة البحث الثنائية (BST) تحافظ على الترتيب: اليسار أصغر، اليمين أكبر، فيتم البحث بـ O(log n) عند التوازن. التراتيب: in-order ⇒ مرتّب، pre-order و post-order.",
  },
  keyPoints: [
    { en: "Each node has at most 2 children.", ar: "لكل عقدة طفلان كحدّ أقصى." },
    { en: "BST: left < node < right.", ar: "في BST: اليسار < العقدة < اليمين." },
    { en: "Balanced BST search: O(log n).", ar: "البحث في BST متوازنة O(log n)." },
    { en: "In-order traversal of BST yields sorted output.", ar: "ترتيب in-order على BST يعطي ترتيبًا تصاعديًا." },
  ],
  visual: <TreeViz />,
  code: [
    { lang: "Python", body: "class Node:\n    def __init__(self, v):\n        self.v, self.l, self.r = v, None, None\n\ndef insert(root, v):\n    if not root: return Node(v)\n    if v < root.v: root.l = insert(root.l, v)\n    else:          root.r = insert(root.r, v)\n    return root\n\ndef inorder(n, out):\n    if not n: return\n    inorder(n.l, out); out.append(n.v); inorder(n.r, out)" },
    { lang: "JavaScript", body: "class TreeNode {\n  constructor(v) { this.v = v; this.l = null; this.r = null; }\n}\nfunction insert(root, v) {\n  if (!root) return new TreeNode(v);\n  if (v < root.v) root.l = insert(root.l, v);\n  else            root.r = insert(root.r, v);\n  return root;\n}" },
  ],
  quizXp: 40,
  quiz: [
    { q: "How many children can a binary-tree node have?", options: ["0", "Up to 1", "Up to 2", "Any number"], correct: 2 },
    { q: "In a BST, left subtree contains values that are…", options: ["Larger", "Smaller", "Equal", "Random"], correct: 1 },
    { q: "In-order traversal of a BST gives values in…", options: ["Reverse order", "Insertion order", "Sorted order", "Random order"], correct: 2 },
    { q: "Best-case search time in a balanced BST?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 1 },
    { q: "Worst-case search in an unbalanced BST?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], correct: 1 },
  ],
};
