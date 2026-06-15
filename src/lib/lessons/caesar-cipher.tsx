import { useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function shift(s: string, k: number) {
  return s.split("").map((c) => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90)  return String.fromCharCode(((code - 65 + k + 26) % 26) + 65);
    if (code >= 97 && code <= 122) return String.fromCharCode(((code - 97 + k + 26) % 26) + 97);
    return c;
  }).join("");
}

function CaesarViz() {
  const [text, setText] = useState("Attack at dawn");
  const [k, setK] = useState(3);
  return (
    <div className="space-y-3">
      <div className="grid gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} className="h-10 rounded-lg bg-card border border-border px-3 text-sm font-mono" />
        <label className="text-xs font-semibold">Shift = {k}
          <input type="range" min={-25} max={25} value={k} onChange={(e) => setK(parseInt(e.target.value))} className="mt-1 w-full accent-primary" />
        </label>
      </div>
      <div className="rounded-xl bg-elevated border border-border p-4 space-y-2">
        <div className="text-xs uppercase font-bold text-muted-foreground">Plain</div>
        <div className="font-mono text-lg break-all">{text}</div>
        <div className="text-xs uppercase font-bold text-primary mt-2">Cipher</div>
        <div className="font-mono text-lg text-primary break-all">{shift(text, k)}</div>
      </div>
      <div className="grid grid-cols-13 gap-0.5 text-[10px] font-mono text-center">
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c, i) => (
          <div key={i} className="rounded bg-card border border-border p-1">
            <div className="font-bold">{c}</div>
            <div className="text-primary">{String.fromCharCode(((i + k + 26) % 26) + 65)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const caesarCipherContent: LessonContent = {
  explanation: {
    en: "The Caesar Cipher is one of the oldest known encryption methods, used by Julius Caesar 2,000 years ago. Each letter in the plaintext is shifted by a fixed number K positions in the alphabet (wrapping around). With K=3, A→D, B→E, …, Z→C. Decryption is the same operation with −K.\n\nIt's a substitution cipher with only 25 possible keys — completely broken by brute force in microseconds, and trivially defeated by frequency analysis (E is the most common letter in English text). Today it's used purely as a teaching example to introduce keys, encryption, and ciphertext.",
    ar: "شيفرة قيصر تُزيح كل حرف بعدد ثابت K. مفتاحها صغير جدًا (25 احتمالًا) ويُكسر بالقوة الغاشمة أو بتحليل التكرار. تُستخدم اليوم تعليميًا فقط.",
  },
  keyPoints: [
    { en: "Symmetric substitution cipher.", ar: "تشفير تبديلي متماثل." },
    { en: "Only 25 possible keys → easily brute-forced.", ar: "25 مفتاحًا فقط — يُكسر بالقوة الغاشمة." },
    { en: "Vulnerable to frequency analysis.", ar: "قابل للكسر بتحليل التكرار." },
    { en: "Educational only — never use for real security.", ar: "تعليمي فقط — لا يصلح للأمن الفعلي." },
  ],
  visual: <CaesarViz />,
  code: [
    { lang: "Python", body: "def caesar(text, k):\n    out = []\n    for c in text:\n        if c.isupper(): out.append(chr((ord(c) - 65 + k) % 26 + 65))\n        elif c.islower(): out.append(chr((ord(c) - 97 + k) % 26 + 97))\n        else: out.append(c)\n    return ''.join(out)\n\nprint(caesar('Attack at dawn', 3))   # 'Dwwdfn dw gdzq'\nprint(caesar('Dwwdfn dw gdzq', -3))  # back to plain" },
    { lang: "JavaScript", body: "const caesar = (text, k) => text.replace(/[a-z]/gi, c => {\n  const base = c <= 'Z' ? 65 : 97;\n  return String.fromCharCode(((c.charCodeAt(0) - base + k + 26) % 26) + base);\n});\nconsole.log(caesar('Attack at dawn', 3));" },
  ],
  quizXp: 30,
  quiz: [
    { q: "How many possible keys does the Caesar cipher have (English alphabet)?", options: ["1", "13", "25", "256"], correct: 2 },
    { q: "Is the Caesar cipher symmetric or asymmetric?", options: ["Symmetric", "Asymmetric", "Both", "Neither"], correct: 0 },
    { q: "Which attack defeats Caesar instantly?", options: ["Side-channel", "Brute force / frequency analysis", "Quantum", "Replay attack"], correct: 1 },
    { q: "Decrypting Caesar with key K is the same as encrypting with…", options: ["K", "−K", "2K", "K²"], correct: 1 },
    { q: "Should you use Caesar to protect real secrets?", options: ["Yes", "Only for short messages", "Only with K > 13", "No — educational only"], correct: 3 },
  ],
};
