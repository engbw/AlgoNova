import { useEffect, useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

async function sha256(text: string): Promise<string> {
  const buf = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function ShaViz() {
  const [text, setText] = useState("hello");
  const [hash, setHash] = useState("");
  useEffect(() => { sha256(text).then(setHash); }, [text]);
  return (
    <div className="space-y-3">
      <input value={text} onChange={(e) => setText(e.target.value)} className="w-full h-10 rounded-lg bg-card border border-border px-3 text-sm font-mono" placeholder="Type anything…" />
      <div className="rounded-xl bg-elevated border border-border p-4 space-y-1">
        <div className="text-xs uppercase font-bold text-muted-foreground">Input ({new Blob([text]).size} bytes)</div>
        <div className="font-mono text-sm break-all">{text || "(empty)"}</div>
        <div className="text-xs uppercase font-bold text-primary mt-3">SHA-256 digest (256 bits / 64 hex chars)</div>
        <div className="font-mono text-xs text-primary break-all">{hash}</div>
      </div>
      <p className="text-xs text-muted-foreground text-center">Try changing one letter and watch the entire hash change — that's the AVALANCHE effect.</p>
    </div>
  );
}

export const sha256Content: LessonContent = {
  explanation: {
    en: "SHA-256 is a CRYPTOGRAPHIC HASH FUNCTION from the SHA-2 family. It takes input of any size and produces a fixed 256-bit (64-hex-character) digest. Three properties make it useful:\n\n1. Deterministic — the same input always produces the same hash.\n2. Pre-image resistance — given a hash, you cannot reverse it to recover the input.\n3. Avalanche — flipping ONE bit of input changes ~half the output bits.\n\nSHA-256 powers Bitcoin block hashing, TLS certificate fingerprints, git commit IDs, and password storage (combined with a salt and a slow key-derivation function like Argon2 or bcrypt — raw SHA-256 alone is NOT a safe password hash).",
    ar: "SHA-256 دالة تجزئة تشفيرية تنتج 256 بت من أي مُدخل. خصائصها: حتمية، يصعب عكسها، وتأثير الانهيار الجليدي. تُستخدم في البتكوين والشهادات والـ git. لا تُستخدم وحدها لتجزئة كلمات المرور — استخدم Argon2/bcrypt.",
  },
  keyPoints: [
    { en: "Fixed 256-bit (64 hex) output.", ar: "ناتج ثابت 256 بت." },
    { en: "One-way: cannot be reversed.", ar: "بطريقة واحدة — لا يُعكَس." },
    { en: "Avalanche: 1-bit input change ≈ 50% output change.", ar: "تغيير بت واحد ≈ نصف الناتج." },
    { en: "For passwords: use a salt + Argon2/bcrypt, not raw SHA-256.", ar: "لكلمات المرور: ملح + Argon2/bcrypt." },
  ],
  visual: <ShaViz />,
  code: [
    { lang: "Python", body: "import hashlib\n\ndigest = hashlib.sha256(b'hello world').hexdigest()\nprint(digest)\n# 'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'" },
    { lang: "JavaScript", body: "async function sha256(text) {\n  const buf = new TextEncoder().encode(text);\n  const h = await crypto.subtle.digest('SHA-256', buf);\n  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2,'0')).join('');\n}\nconsole.log(await sha256('hello world'));" },
  ],
  quizXp: 50,
  quiz: [
    { q: "Output length of SHA-256?", options: ["128 bits", "256 bits", "512 bits", "Variable"], correct: 1 },
    { q: "SHA-256 is…", options: ["Symmetric encryption", "Asymmetric encryption", "A cryptographic hash", "A compression algorithm"], correct: 2 },
    { q: "What is the 'avalanche effect'?", options: ["Hashing is fast", "Tiny input change ⇒ large output change", "Long inputs hash faster", "Hashes can be reversed"], correct: 1 },
    { q: "Is raw SHA-256 a safe password hash on its own?", options: ["Yes", "No — use Argon2/bcrypt with a salt", "Only with SSL", "Only on short passwords"], correct: 1 },
    { q: "Can you recover the original input from a SHA-256 digest?", options: ["Yes, trivially", "No (one-way function)", "Only with the key", "Only for short inputs"], correct: 1 },
  ],
};
