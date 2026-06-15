import { useMemo, useState } from "react";
import type { LessonContent } from "@/components/LessonShell";

function gcd(a: number, b: number): number { while (b) [a, b] = [b, a % b]; return a; }
function modpow(base: bigint, exp: bigint, mod: bigint): bigint {
  let r = 1n; base = base % mod;
  while (exp > 0n) { if (exp & 1n) r = (r * base) % mod; exp >>= 1n; base = (base * base) % mod; }
  return r;
}
function modInverse(e: number, phi: number): number {
  let [g, x] = [phi, e]; let [a, b] = [0, 1];
  while (b !== 0) { const q = Math.floor(g / b); [g, b] = [b, g - q * b]; [a, b === 0 ? 0 : 0, ] = [b, a - q * b] as any; }
  // proper extended euclidean:
  let r0 = phi, r1 = e, s0 = 0, s1 = 1;
  while (r1 !== 0) { const q = Math.floor(r0 / r1); [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; }
  return ((s0 % phi) + phi) % phi;
}

function RsaViz() {
  const [p, setP] = useState(11);
  const [q, setQ] = useState(13);
  const [e, setE] = useState(7);
  const [msg, setMsg] = useState(42);
  const { n, phi, validE, d, ok, cipher, decrypted } = useMemo(() => {
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    const validE = gcd(e, phi) === 1 && e > 1 && e < phi;
    if (!validE) return { n, phi, validE, d: 0, ok: false, cipher: 0n, decrypted: 0n };
    const d = modInverse(e, phi);
    const cipher = modpow(BigInt(msg), BigInt(e), BigInt(n));
    const decrypted = modpow(cipher, BigInt(d), BigInt(n));
    return { n, phi, validE, d, ok: true, cipher, decrypted };
  }, [p, q, e, msg]);

  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <label>Prime p
          <select value={p} onChange={(e) => setP(parseInt(e.target.value))} className="mt-1 w-full h-9 rounded-lg bg-card border border-border px-2 font-mono">{primes.map(x => <option key={x}>{x}</option>)}</select>
        </label>
        <label>Prime q
          <select value={q} onChange={(e) => setQ(parseInt(e.target.value))} className="mt-1 w-full h-9 rounded-lg bg-card border border-border px-2 font-mono">{primes.map(x => <option key={x}>{x}</option>)}</select>
        </label>
        <label>Public exponent e
          <input type="number" value={e} onChange={(ev) => setE(parseInt(ev.target.value) || 0)} className="mt-1 w-full h-9 rounded-lg bg-card border border-border px-2 font-mono" />
        </label>
        <label>Message m (&lt; n)
          <input type="number" value={msg} onChange={(ev) => setMsg(parseInt(ev.target.value) || 0)} className="mt-1 w-full h-9 rounded-lg bg-card border border-border px-2 font-mono" />
        </label>
      </div>
      <div className="rounded-xl bg-elevated border border-border p-4 space-y-1 text-sm font-mono">
        <div>n = p·q = <b className="text-primary">{n}</b></div>
        <div>φ(n) = (p−1)(q−1) = <b className="text-primary">{phi}</b></div>
        {!validE ? (
          <div className="text-rose-500">e must satisfy 1 &lt; e &lt; φ and gcd(e, φ) = 1</div>
        ) : (
          <>
            <div>d (private) = e⁻¹ mod φ = <b className="text-amber-500">{d}</b></div>
            <div>Cipher c = m^e mod n = <b className="text-primary">{cipher.toString()}</b></div>
            <div>Decrypt c^d mod n = <b className="text-emerald-500">{decrypted.toString()}</b> {ok && Number(decrypted) === msg && "✓"}</div>
          </>
        )}
      </div>
    </div>
  );
}

export const rsaBasicsContent: LessonContent = {
  explanation: {
    en: "RSA is the first widely-used PUBLIC-KEY cryptosystem (Rivest–Shamir–Adleman, 1977). Anyone can encrypt with your PUBLIC key, but only YOU can decrypt with the matching PRIVATE key. Setup:\n\n1. Choose two large primes p and q. Compute n = p·q and φ(n) = (p−1)(q−1).\n2. Pick a public exponent e (commonly 65537) coprime with φ(n).\n3. Compute the private exponent d ≡ e⁻¹ (mod φ(n)).\n4. Public key = (n, e). Private key = (n, d).\n\nEncryption: c = mᵉ mod n. Decryption: m = cᵈ mod n. The security rests on the difficulty of factoring n into p and q. Real RSA uses ≥2048-bit n. Toy primes (like in the demo) are easy to factor — for learning only.",
    ar: "RSA أول نظام تشفير بمفتاح عام واسع الاستخدام. اختر عددين أوليين كبيرين p, q، احسب n=pq وφ=(p−1)(q−1)، ثم e وd حيث e·d≡1 (mod φ). تعتمد أمانه على صعوبة تحليل n. n الحقيقي ≥ 2048 بت.",
  },
  keyPoints: [
    { en: "Asymmetric: public encrypts, private decrypts.", ar: "غير متماثل." },
    { en: "Security = hardness of factoring n.", ar: "أمانه = صعوبة تحليل n." },
    { en: "Real keys are 2048+ bits.", ar: "المفاتيح الحقيقية ≥ 2048 بت." },
    { en: "Used in TLS, SSH, code signing, PGP.", ar: "تُستخدم في TLS و SSH والتوقيع." },
  ],
  visual: <RsaViz />,
  code: [
    { lang: "Python", body: "from cryptography.hazmat.primitives.asymmetric import rsa, padding\nfrom cryptography.hazmat.primitives import hashes\n\nkey = rsa.generate_private_key(public_exponent=65537, key_size=2048)\npub = key.public_key()\nciphertext = pub.encrypt(b'hello', padding.OAEP(\n    mgf=padding.MGF1(algorithm=hashes.SHA256()),\n    algorithm=hashes.SHA256(), label=None))\nplaintext = key.decrypt(ciphertext, padding.OAEP(\n    mgf=padding.MGF1(algorithm=hashes.SHA256()),\n    algorithm=hashes.SHA256(), label=None))" },
    { lang: "JavaScript", body: "// Browser SubtleCrypto (sketch)\nconst { publicKey, privateKey } = await crypto.subtle.generateKey(\n  { name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: 'SHA-256' },\n  true, ['encrypt', 'decrypt']);\nconst c = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, publicKey, new TextEncoder().encode('hello'));\nconst m = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, privateKey, c);" },
  ],
  quizXp: 55,
  quiz: [
    { q: "RSA is what kind of cryptosystem?", options: ["Symmetric", "Asymmetric (public-key)", "Hash function", "Stream cipher"], correct: 1 },
    { q: "What math problem does RSA's security rely on?", options: ["Sorting", "Factoring large integers", "Graph coloring", "Polynomial multiplication"], correct: 1 },
    { q: "Which key encrypts a message intended for Alice?", options: ["Alice's private key", "Alice's public key", "Bob's private key", "A shared secret"], correct: 1 },
    { q: "Typical modern RSA key size?", options: ["128 bits", "512 bits", "≥ 2048 bits", "8 bits"], correct: 2 },
    { q: "Encryption formula in RSA?", options: ["c = m + e mod n", "c = mᵉ mod n", "c = e^m mod n", "c = m·d mod n"], correct: 1 },
  ],
};
